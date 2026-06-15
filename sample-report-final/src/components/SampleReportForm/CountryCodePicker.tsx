import React, { useState, useEffect, useMemo, useCallback } from "react";
import { Check, ChevronsUpDown, Search, Clock, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Drawer,
  DrawerContent,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  CountryCode,
  Region,
  REGIONS,
  getCountriesByRegion,
  getRecentCountries,
  addRecentCountry,
  getCountryKey,
  findCountryByKey,
  COUNTRY_CODES,
} from "./countryData";

interface CountryCodePickerProps {
  value: string;
  onValueChange: (value: string, country: CountryCode) => void;
  className?: string;
}

const CountryCodePicker = ({
  value,
  onValueChange,
  className,
}: CountryCodePickerProps) => {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [recentKeys, setRecentKeys] = useState<string[]>([]);
  const isMobile = useIsMobile();

  // Load recent countries on mount
  useEffect(() => {
    setRecentKeys(getRecentCountries());
  }, []);

  // Find selected country by matching code (for display)
  const selectedCountry = COUNTRY_CODES.find((c) => c.code === value);

  // Get countries grouped by region
  const countriesByRegion = useMemo(() => getCountriesByRegion(), []);

  // Get recent countries as CountryCode objects
  const recentCountries = useMemo(() => {
    return recentKeys
      .map((key) => findCountryByKey(key))
      .filter((c): c is CountryCode => c !== undefined);
  }, [recentKeys]);

  // Filter countries based on search
  const filterCountries = useCallback((countries: CountryCode[]) => {
    if (!searchQuery) return countries;
    const query = searchQuery.toLowerCase();
    return countries.filter(
      (country) =>
        country.country.toLowerCase().includes(query) ||
        country.code.includes(query)
    );
  }, [searchQuery]);

  const handleSelect = useCallback((country: CountryCode) => {
    const key = getCountryKey(country);
    addRecentCountry(key);
    setRecentKeys(getRecentCountries());
    onValueChange(country.code, country);
    setOpen(false);
    setSearchQuery("");
  }, [onValueChange]);

  const renderCountryItem = useCallback((country: CountryCode, showRegion = false) => {
    const uniqueKey = `${country.code}-${country.country}-${country.region}`;
    return (
      <CommandItem
        key={uniqueKey}
        value={uniqueKey}
        onSelect={() => handleSelect(country)}
        className="flex items-center gap-3 cursor-pointer min-h-[44px] py-2"
      >
        <span className="text-lg">{country.flag}</span>
        <div className="flex flex-col flex-1">
          <span className="font-medium">{country.country}</span>
          <span className="text-xs text-muted-foreground">
            {country.code} • {country.minLen === country.maxLen
              ? `${country.minLen} digits`
              : `${country.minLen}-${country.maxLen} digits`}
            {showRegion && ` • ${country.region}`}
          </span>
        </div>
        <Check
          className={cn(
            "h-4 w-4",
            value === country.code ? "opacity-100 text-primary" : "opacity-0"
          )}
        />
      </CommandItem>
    );
  }, [handleSelect, value]);

  // Check if we have results in any region
  const hasSearchResults = useMemo(() => {
    if (!searchQuery) return true;
    return REGIONS.some((region) => filterCountries(countriesByRegion[region]).length > 0);
  }, [searchQuery, countriesByRegion, filterCountries]);

  const TriggerButton = (
    <Button
      variant="outline"
      role="combobox"
      aria-expanded={open}
      className={cn(
        "w-[140px] h-14 min-h-[44px] justify-between rounded-xl border-2 border-border/50 bg-secondary/30 hover:bg-secondary/50 font-normal",
        className
      )}
    >
      {selectedCountry ? (
        <span className="flex items-center gap-2">
          <span className="text-lg">{selectedCountry.flag}</span>
          <span className="font-medium">{selectedCountry.code}</span>
        </span>
      ) : (
        <span className="text-muted-foreground">Select</span>
      )}
      <ChevronsUpDown className="ml-1 h-4 w-4 shrink-0 opacity-50" />
    </Button>
  );

  const CountryList = (
    <Command shouldFilter={false} className="bg-popover">
      <div className="flex items-center border-b px-3 bg-background sticky top-0 z-10">
        <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
        <input
          placeholder="Search country or code..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex h-12 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
          autoFocus
        />
      </div>
      <CommandList className={cn(
        "bg-popover",
        isMobile ? "max-h-[60vh]" : "max-h-[400px]"
      )}>
        {!hasSearchResults && (
          <CommandEmpty>No country found.</CommandEmpty>
        )}

        {/* Recently Used Section */}
        {!searchQuery && recentCountries.length > 0 && (
          <CommandGroup>
            <div className="flex items-center gap-2 px-2 py-1.5 text-xs font-semibold text-muted-foreground">
              <Clock className="h-3 w-3" />
              Recently Used
            </div>
            {recentCountries.map((country) => renderCountryItem(country, true))}
          </CommandGroup>
        )}

        {/* Regions */}
        {REGIONS.map((region) => {
          const countries = filterCountries(countriesByRegion[region]);
          if (countries.length === 0) return null;

          // When searching, show matching results from all regions including Popular
          // Only hide "Popular" label when searching (show results without region header)
          const showRegionHeader = !searchQuery || region !== "Popular";

          return (
            <CommandGroup key={region}>
              {showRegionHeader && (
                <div className="flex items-center gap-2 px-2 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  <Globe className="h-3 w-3" />
                  {region}
                </div>
              )}
              {countries.map((country) => renderCountryItem(country))}
            </CommandGroup>
          );
        })}
      </CommandList>
    </Command>
  );

  // Use Drawer on mobile for better UX
  if (isMobile) {
    return (
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerTrigger asChild>
          {TriggerButton}
        </DrawerTrigger>
        <DrawerContent className="max-h-[85vh]">
          <div className="pt-4">
            {CountryList}
          </div>
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        {TriggerButton}
      </PopoverTrigger>
      <PopoverContent className="w-[320px] p-0 bg-popover" align="start">
        {CountryList}
      </PopoverContent>
    </Popover>
  );
};

export default CountryCodePicker;
