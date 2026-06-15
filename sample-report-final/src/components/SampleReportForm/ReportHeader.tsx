import { FileDown } from "lucide-react";

interface ReportHeaderProps {
  reportTitle: string;
}

const ReportHeader = ({ reportTitle }: ReportHeaderProps) => {
  return (
    <div className="relative text-center py-12 px-6 overflow-hidden bg-gradient-to-br from-ken-purple via-ken-purple-dark to-ken-charcoal">
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-ken-purple/20 via-transparent to-ken-red/10 animate-pulse-subtle" />
      
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-72 h-72 bg-white rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-56 h-56 bg-ken-red rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3 opacity-50" />
        <div className="absolute top-1/2 left-1/2 w-40 h-40 bg-white rounded-full blur-2xl transform -translate-x-1/2 -translate-y-1/2 opacity-30" />
      </div>
      
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/15 backdrop-blur-sm rounded-full border border-white/20 mb-5 animate-fade-in-up shadow-lg">
          <FileDown className="w-4 h-4 text-white" />
          <span className="text-sm font-medium text-white">Download Sample Report</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-semibold text-white leading-tight max-w-2xl mx-auto animate-fade-in-up animation-delay-100 drop-shadow-md">
          {reportTitle}
        </h1>
      </div>
    </div>
  );
};

export default ReportHeader;