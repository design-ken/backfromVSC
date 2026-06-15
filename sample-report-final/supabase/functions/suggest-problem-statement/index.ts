import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { 
      industry, 
      services, 
      geography, 
      currentText, 
      type = "problem", 
      mode = "suggest",
      problemStatement,
      projectObjective,
    } = await req.json();
    
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const servicesStr = Array.isArray(services) && services.length > 0 ? services.join(", ") : "Not specified";

    // Refine mode - improve existing text
    if (mode === "refine" && currentText) {
      const refinePrompts: Record<string, { system: string; user: string }> = {
        problem: {
          system: `You are a business writing expert at Ken Research. Refine the user's problem statement to be clearer, more professional, and more actionable. Keep the core meaning but improve clarity, grammar, and professional tone. Return ONLY the refined text, no quotes, no explanation.`,
          user: `Refine this problem statement:\n\n"${currentText}"\n\nMake it clearer and more professional while preserving the user's intent.`
        },
        objective: {
          system: `You are a business writing expert at Ken Research. Refine the user's project objective to be clearer, more measurable, and outcome-focused. Keep the core meaning but improve clarity and professional tone. Return ONLY the refined text, no quotes, no explanation.`,
          user: `Context - Problem Statement: "${problemStatement || 'Not provided'}"\n\nRefine this project objective:\n\n"${currentText}"\n\nMake it clearer, more measurable, and aligned with the problem statement while preserving the user's intent.`
        },
        deliverable: {
          system: `You are a business writing expert at Ken Research. Refine the user's deliverables description to be clearer and more specific. Keep the core meaning but improve clarity and professional tone. Return ONLY the refined text, no quotes, no explanation.`,
          user: `Context:\n- Problem Statement: "${problemStatement || 'Not provided'}"\n- Project Objective: "${projectObjective || 'Not provided'}"\n\nRefine this deliverables description:\n\n"${currentText}"\n\nMake it clearer and more specific while preserving the user's intent.`
        }
      };

      const refinePrompt = refinePrompts[type] || refinePrompts.problem;
      
      console.log("Refining text with context:", { type, textLength: currentText.length, hasProblemStatement: !!problemStatement });

      const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-2.5-flash",
          messages: [
            { role: "system", content: refinePrompt.system },
            { role: "user", content: refinePrompt.user }
          ],
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("AI gateway error:", response.status, errorText);
        
        if (response.status === 429) {
          return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }), {
            status: 429,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          });
        }
        if (response.status === 402) {
          return new Response(JSON.stringify({ error: "Service temporarily unavailable." }), {
            status: 402,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          });
        }
        throw new Error(`AI gateway error: ${response.status}`);
      }

      const data = await response.json();
      const refinedText = data.choices?.[0]?.message?.content?.trim();
      
      return new Response(JSON.stringify({ refinedText }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Suggest mode - generate new suggestions
    const prompts: Record<string, { system: string; user: string }> = {
      problem: {
        system: `You are a business consultant at Ken Research helping users articulate their research and consulting challenges. 
Generate 3-5 concise, professional problem statement suggestions based on the user's context.
Each suggestion should be 1-2 sentences, actionable, and specific to their industry/service needs.
Focus on business challenges that Ken Research can address: market intelligence, competitive analysis, strategic consulting, surveys, procurement, expert panels.
Return ONLY a valid JSON array of strings, no markdown, no other text. Example: ["suggestion 1", "suggestion 2"]`,
        user: `Generate problem statement suggestions for a business research request:
- Industry: ${industry || "Not specified"}
- Services needed: ${servicesStr}
- Target Geography: ${geography || "Not specified"}
${currentText ? `- User's current draft: "${currentText}"` : "- No draft provided yet"}

Generate clear, professional problem statements that help them articulate their business challenge.`
      },
      objective: {
        system: `You are a business consultant at Ken Research helping users define clear, measurable project objectives.
Generate 3-5 concise, professional objective statements that DIRECTLY ADDRESS the user's stated problem.
Each suggestion should be outcome-focused, specific, measurable, and achievable within a typical consulting engagement.
Focus on outcomes Ken Research delivers: market sizing, competitive positioning, investment recommendations, cost optimization, strategic roadmaps.
Return ONLY a valid JSON array of strings, no markdown, no other text. Example: ["objective 1", "objective 2"]`,
        user: `Generate project objective suggestions based on:

PROBLEM STATEMENT: "${problemStatement || currentText || 'Not provided'}"

Additional Context:
- Industry: ${industry || "Not specified"}
- Services needed: ${servicesStr}
- Target Geography: ${geography || "Not specified"}
${currentText && currentText !== problemStatement ? `- User's current objective draft: "${currentText}"` : ""}

Generate clear, measurable objectives that would SOLVE the stated problem. Each objective should directly relate to the problem statement.`
      },
      deliverable: {
        system: `You are a business consultant at Ken Research helping users define expected deliverables for their project.
Generate 3-5 concise, specific deliverable suggestions that would ACHIEVE the stated objective and SOLVE the problem.
Each suggestion should describe concrete outputs Ken Research provides: market reports, competitive landscapes, survey findings, expert interview summaries, investment memos, GTM strategy documents, Excel models, PowerPoint presentations.
Return ONLY a valid JSON array of strings, no markdown, no other text. Example: ["deliverable 1", "deliverable 2"]`,
        user: `Generate deliverable suggestions based on:

PROBLEM STATEMENT: "${problemStatement || 'Not provided'}"
PROJECT OBJECTIVE: "${projectObjective || 'Not provided'}"

Additional Context:
- Industry: ${industry || "Not specified"}
- Services needed: ${servicesStr}
- Target Geography: ${geography || "Not specified"}
${currentText ? `- User's current deliverable draft: "${currentText}"` : ""}

Generate specific, actionable deliverables (reports, presentations, data models, etc.) that would achieve the objective and solve the stated problem.`
      }
    };

    const selectedPrompt = prompts[type] || prompts.problem;
    const systemPrompt = selectedPrompt.system;
    const userPrompt = selectedPrompt.user;

    console.log("Calling Lovable AI with context:", { 
      industry, 
      services, 
      geography, 
      type, 
      hasCurrentText: !!currentText,
      hasProblemStatement: !!problemStatement,
      hasProjectObjective: !!projectObjective 
    });

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Service temporarily unavailable." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    
    console.log("AI response content:", content);

    // Parse JSON array from response, handling potential markdown wrapper
    let suggestions: string[];
    try {
      // Remove potential markdown code block wrapper
      const cleanContent = content.replace(/```json\n?|\n?```/g, '').trim();
      suggestions = JSON.parse(cleanContent);
      
      if (!Array.isArray(suggestions)) {
        throw new Error("Response is not an array");
      }
    } catch (parseError) {
      console.error("Failed to parse AI response:", parseError, content);
      // Fallback: context-aware suggestions
      if (type === "objective" && problemStatement) {
        suggestions = [
          `Define market size and growth trajectory for ${industry || "the target market"} to address the stated challenge.`,
          `Identify key competitors and their positioning to inform strategic decisions.`,
          `Develop actionable recommendations with clear implementation roadmap.`
        ];
      } else if (type === "deliverable" && (problemStatement || projectObjective)) {
        suggestions = [
          `Comprehensive market intelligence report with competitive landscape analysis.`,
          `Executive summary presentation with key findings and recommendations.`,
          `Excel-based data model with market sizing and forecasting.`
        ];
      } else {
        suggestions = [
          "We need market intelligence to understand competitive dynamics in our target segment.",
          "Our organization requires data-driven insights to inform strategic expansion decisions.",
          "We're seeking expert analysis to validate our market entry hypothesis."
        ];
      }
    }
    
    return new Response(JSON.stringify({ suggestions }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error in suggest-problem-statement:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to generate suggestions";
    return new Response(JSON.stringify({ error: errorMessage }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
