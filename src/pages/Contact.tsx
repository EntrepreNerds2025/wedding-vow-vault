import { Helmet } from "react-helmet-async";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useToast } from "@/hooks/use-toast";
import { useParams, useNavigate } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { format } from "date-fns";
import { CalendarIcon, Mail, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { submitContactInquiry } from "@/lib/contact-inquiry";
import { useInquiryCheck } from "@/lib/use-inquiry-check";

function InquiryFallback({ blocked = false }: { blocked?: boolean } = {}) {
  return (
    <div role="alert" className="space-y-2 rounded-lg border border-border p-4 font-body">
      <p className="font-semibold">{blocked ? "The spam check is unavailable." : "We couldn’t confirm your inquiry."}</p>
      <p>Your details are still here. Try again, or reach us directly.</p>
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        <a href="mailto:info@dreamstreams.ca" className="underline underline-offset-4">info@dreamstreams.ca</a>
        <a href="tel:+16478329775" className="underline underline-offset-4">647-832-9775</a>
      </div>
    </div>
  );
}

function InquiryCheck({ check }: { check: ReturnType<typeof useInquiryCheck> }) {
  if (!check.enabled) return null;
  return (
    <div className="space-y-2">
      <div ref={check.ref} />
      {check.failed && (
        <>
          <InquiryFallback blocked />
          {check.canRetry && <button type="button" className="underline" onClick={check.reset}>Retry spam check</button>}
        </>
      )}
    </div>
  );
}

const TIME_OPTIONS = [
  "TBD",
  "8:00 AM", "8:30 AM", "9:00 AM", "9:30 AM",
  "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM",
  "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM",
  "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM",
  "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM",
  "8:00 PM",
];


const HOW_HEARD_OPTIONS_WEDDING = [
  "Google Search",
  "Social Media",
  "Referral",
  "Church/Place of Worship",
  "Other",
];

const HOW_HEARD_OPTIONS_FUNERAL = [
  "Google Search",
  "Social Media",
  "Referral",
  "Funeral Home",
  "Church/Place of Worship",
  "Other",
];

const WEDDING_ADDONS = [
  "Dream Story",
  "Dream Thank You",
  "Wedding Highlight Film",
  "Social Media Highlight",
  "Additional 1+ Hour",
  "Reception",
  "Zoom TV Monitor",
  "Drone Operator",
  "None",
];

const HOW_HEARD_OPTIONS_CORPORATE = [
  "Google Search",
  "Social Media",
  "Referral",
  "Attended an event we streamed",
  "Church/Place of Worship",
  "Other",
];

const CORPORATE_NEEDS = [
  "Livestream",
  "Recording",
  "Same-day clips, reels and stories",
  "Speaker clip pack",
  "Virtual tickets or paid replay on our own Eventbrite or Vimeo",
  "Sponsor line",
];

// Schemas
const funeralSchema = z.object({
  company_fax: z.string().optional(),
  full_name: z.string().trim().min(1, "Full name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().min(1, "Phone is required").max(30),
  event_date: z.string().optional(),
  start_time: z.string().trim().min(1, "Start time is required").max(50),
  location: z.string().trim().max(200).optional(),
  how_heard: z.string().optional(),
  message: z.string().trim().max(2000).optional(),
});

const weddingSchema = z.object({
  company_fax: z.string().optional(),
  bride_name: z.string().trim().min(1, "Bride's name is required").max(100),
  groom_name: z.string().trim().min(1, "Groom's name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().min(1, "Phone is required").max(30),
  wedding_date: z.string().optional(),
  ceremony_time: z.string().trim().min(1, "Ceremony time is required").max(50),
  venue_address: z.string().trim().max(300).optional(),
  package_interest: z.string().optional(),
  add_ons: z.array(z.string()).optional(),
  internet_situation: z.string().optional(),
  how_heard: z.string().optional(),
  message: z.string().trim().max(2000).optional(),
});

const corporateSchema = z.object({
  company_fax: z.string().optional(),
  organization: z.string().trim().min(1, "Organization is required").max(150),
  full_name: z.string().trim().min(1, "Contact name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().min(1, "Phone is required").max(30),
  event_name: z.string().trim().max(200).optional(),
  event_date: z.string().optional(),
  start_time: z.string().trim().min(1, "Start time is required").max(50),
  venue: z.string().trim().max(300).optional(),
  audience: z.string().trim().max(300).optional(),
  needs: z.array(z.string()).optional(),
  ticketing_today: z.string().trim().max(300).optional(),
  how_heard: z.string().optional(),
  message: z.string().trim().max(2000).optional(),
});

type FuneralFormData = z.infer<typeof funeralSchema>;
type CorporateFormData = z.infer<typeof corporateSchema>;
type WeddingFormData = z.infer<typeof weddingSchema>;

const inputClass = "border-0 border-b-2 border-border rounded-none bg-transparent px-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-accent font-body placeholder:text-muted-foreground/50";
const labelClass = "font-body text-sm text-muted-foreground uppercase tracking-wider";

const serviceConfig = {
  corporate: { label: "Corporate & Community", subtitle: "TELL US ABOUT YOUR EVENT" },
  funerals: { label: "Funeral", subtitle: "WE WOULD LOVE TO HELP HONOUR YOUR LOVED ONE" },
  weddings: { label: "Wedding", subtitle: "WE WOULD LOVE TO CAPTURE YOUR WEDDING STORY" },
  other: { label: "Other", subtitle: "WE WOULD LOVE TO HEAR ABOUT YOUR PROJECT" },
} as const;

type ServiceType = keyof typeof serviceConfig;

const contactMetadata: Record<ServiceType, { title: string; description: string }> = {
  corporate: {
    title: "Corporate and Community Event Inquiry | Dream Streams",
    description: "Request a quote for corporate and community event livestreaming in Toronto, the GTA and Durham Region. Pricing on request.",
  },
  funerals: {
    title: "Contact Us | Dream Streams",
    description: "Contact Dream Streams about private funeral and celebration of life livestreaming in Toronto and the GTA.",
  },
  weddings: {
    title: "Contact Us | Dream Streams",
    description: "Contact Dream Streams about wedding livestreaming in Toronto, the GTA and Durham Region.",
  },
  other: {
    title: "Contact Us | Dream Streams",
    description: "Contact Dream Streams about your livestreaming project in Toronto, the GTA and Durham Region.",
  },
};

// ── Funeral / Other Form ──
function FuneralForm({ inquiryType }: { inquiryType: "funeral" | "other" }) {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const check = useInquiryCheck();
  const { register, handleSubmit, control, reset, setError, formState: { errors } } = useForm<FuneralFormData>({
    resolver: zodResolver(funeralSchema),
    defaultValues: { start_time: "" },
  });

  const onSubmit = async (data: FuneralFormData) => {
    setSubmitting(true);
    try {
      const nameParts = data.full_name.trim().split(/\s+/);
      const payload = {
        ...data,
        first_name: nameParts[0],
        last_name: nameParts.slice(1).join(" ") || nameParts[0],
      };
      await submitContactInquiry(inquiryType, payload, check.token);
      const description = inquiryType === "funeral"
        ? "We'll be in touch soon to help honour your loved one."
        : "We'll be in touch soon about your project.";
      toast({ title: "Inquiry received.", description });
      reset();
    } catch {
      setError("root.submission", { type: "unconfirmed" });
    } finally {
      check.reset();
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
        <div className="space-y-2">
          <Label className={labelClass}>Full Name *</Label>
          <Input {...register("full_name")} placeholder="Full Name" className={inputClass} />
          {errors.full_name && <p className="text-sm text-destructive">{errors.full_name.message}</p>}
        </div>
        <div className="space-y-2">
          <Label className={labelClass}>Email *</Label>
          <Input {...register("email")} type="email" placeholder="Email" className={inputClass} />
          {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
        </div>
        <div className="space-y-2">
          <Label className={labelClass}>Phone *</Label>
          <Input {...register("phone")} placeholder="Phone" className={inputClass} />
          {errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
        </div>
        <div className="space-y-2">
          <Label className={labelClass}>{inquiryType === "funeral" ? "Event Date" : "Project Date"}</Label>
          <Controller
            name="event_date"
            control={control}
            render={({ field }) => {
              const dateValue = field.value ? new Date(field.value) : undefined;
              return (
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(inputClass, "w-full justify-start text-left font-normal", !field.value && "text-muted-foreground/50")}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {field.value ? format(new Date(field.value), "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={dateValue}
                      onSelect={(date) => field.onChange(date ? format(date, "yyyy-MM-dd") : "")}
                      initialFocus
                      className={cn("p-3 pointer-events-auto")}
                    />
                  </PopoverContent>
                </Popover>
              );
            }}
          />
        </div>
        <div className="space-y-2">
          <Label className={labelClass}>Start Time *</Label>
          <Controller
            name="start_time"
            control={control}
            render={({ field }) => (
              <Select onValueChange={field.onChange} value={field.value}>
                <SelectTrigger className={inputClass}>
                  <SelectValue placeholder="Select time..." />
                </SelectTrigger>
                <SelectContent>
                  {TIME_OPTIONS.map((t) => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.start_time && <p className="text-sm text-destructive">{errors.start_time.message}</p>}
        </div>
        <div className="space-y-2">
          <Label className={labelClass}>Location</Label>
          <Input {...register("location")} placeholder="City, Venue" className={inputClass} />
        </div>
        <div className="space-y-2">
          <Label className={labelClass}>How did you hear about us?</Label>
          <Controller
            name="how_heard"
            control={control}
            render={({ field }) => (
              <Select onValueChange={field.onChange} value={field.value}>
                <SelectTrigger className={inputClass}>
                  <SelectValue placeholder="Select..." />
                </SelectTrigger>
                <SelectContent>
                  {HOW_HEARD_OPTIONS_FUNERAL.map((opt) => (
                    <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label className={labelClass}>{inquiryType === "funeral" ? "Tell us about the service" : "Tell me more about your project"}</Label>
        <Textarea {...register("message")} placeholder="Share any details..." className={`${inputClass} min-h-[100px]`} />
      </div>
      <input type="text" {...register("company_fax")} autoComplete="off" tabIndex={-1} aria-hidden="true" className="hidden" />
      <InquiryCheck check={check} />
      {!check.failed && errors.root?.submission && <InquiryFallback />}
      <Button
        type="submit"
        disabled={submitting || (check.enabled && !check.token)}
        className="bg-accent hover:bg-accent/90 text-accent-foreground font-body px-10"
      >
        {submitting ? "Sending..." : "Submit"}
      </Button>
    </form>
  );
}

// ── Corporate & Community Form ──
function CorporateForm() {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const check = useInquiryCheck();
  const { register, handleSubmit, control, reset, setError, formState: { errors }, watch, setValue } = useForm<CorporateFormData>({
    resolver: zodResolver(corporateSchema),
    defaultValues: { needs: [], start_time: "" },
  });

  const needs = watch("needs") || [];
  const toggleNeed = (need: string) => {
    setValue("needs", needs.includes(need) ? needs.filter((n) => n !== need) : [...needs, need]);
  };

  const onSubmit = async (data: CorporateFormData) => {
    setSubmitting(true);
    try {
      const nameParts = data.full_name.trim().split(/\s+/);
      const payload = {
        ...data,
        first_name: nameParts[0],
        last_name: nameParts.slice(1).join(" ") || nameParts[0],
      };
      await submitContactInquiry("corporate", payload, check.token);
      // TODO(Rovonn): confirm the reply window before launch, e.g. "within 2 business days".
      toast({ title: "Thank you.", description: "We will reply soon with next steps." });
      reset();
    } catch {
      setError("root.submission", { type: "unconfirmed" });
    } finally {
      check.reset();
      setSubmitting(false);
    }
  };

  const field = (name: keyof CorporateFormData, label: string, placeholder: string, required = false, type = "text") => (
    <div className="space-y-2">
      <Label className={labelClass} htmlFor={`corp-${name}`}>{label}{required ? " *" : ""}</Label>
      <Input id={`corp-${name}`} {...register(name)} type={type} placeholder={placeholder} className={inputClass} />
      {errors[name] && <p className="text-sm text-destructive">{errors[name]?.message as string}</p>}
    </div>
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <p className="font-body text-sm text-muted-foreground text-center">
        Pricing on request. All quotes are plus HST.
      </p>
      <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
        {field("organization", "Organization", "Organization name", true)}
        {field("full_name", "Contact Name", "Your name", true)}
        {field("email", "Email", "Email", true, "email")}
        {field("phone", "Phone", "Phone", true)}
        {field("event_name", "Event Name", "Conference, AGM, gala...")}
        <div className="space-y-2">
          <Label className={labelClass}>Event Date</Label>
          <Controller
            name="event_date"
            control={control}
            render={({ field: f }) => {
              const dateValue = f.value ? new Date(f.value) : undefined;
              return (
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(inputClass, "w-full justify-start text-left font-normal", !f.value && "text-muted-foreground/50")}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {f.value ? format(new Date(f.value), "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={dateValue}
                      onSelect={(date) => f.onChange(date ? format(date, "yyyy-MM-dd") : "")}
                      initialFocus
                      className={cn("p-3 pointer-events-auto")}
                    />
                  </PopoverContent>
                </Popover>
              );
            }}
          />
        </div>
        <div className="space-y-2">
          <Label className={labelClass}>Start Time *</Label>
          <Controller
            name="start_time"
            control={control}
            render={({ field: f }) => (
              <Select onValueChange={f.onChange} value={f.value}>
                <SelectTrigger className={inputClass}>
                  <SelectValue placeholder="Select time..." />
                </SelectTrigger>
                <SelectContent>
                  {TIME_OPTIONS.map((t) => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.start_time && <p className="text-sm text-destructive">{errors.start_time.message}</p>}
        </div>
        {field("venue", "Venue", "Venue name and city")}
        <div className="md:col-span-2">
          {field("audience", "Expected Audience", "For example: 200 in the room, members watching online")}
        </div>
      </div>

      <div className="space-y-3">
        <Label className={labelClass}>What you need</Label>
        <div className="grid sm:grid-cols-2 gap-3">
          {CORPORATE_NEEDS.map((need, i) => (
            <div key={need} className="flex items-start gap-2">
              <Checkbox
                checked={needs.includes(need)}
                onCheckedChange={() => toggleNeed(need)}
                id={`need-${i}`}
                className="mt-0.5"
              />
              <Label htmlFor={`need-${i}`} className="font-body text-sm cursor-pointer leading-snug">{need}</Label>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
        {field("ticketing_today", "How you sell tickets today", "Optional")}
        <div className="space-y-2">
          <Label className={labelClass}>How did you hear about us?</Label>
          <Controller
            name="how_heard"
            control={control}
            render={({ field: f }) => (
              <Select onValueChange={f.onChange} value={f.value}>
                <SelectTrigger className={inputClass}>
                  <SelectValue placeholder="Select..." />
                </SelectTrigger>
                <SelectContent>
                  {HOW_HEARD_OPTIONS_CORPORATE.map((opt) => (
                    <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label className={labelClass} htmlFor="corp-message">Tell us about your event</Label>
        <Textarea id="corp-message" {...register("message")} placeholder="Run of show, speakers, who needs to watch..." className={`${inputClass} min-h-[100px]`} />
      </div>

      <input type="text" {...register("company_fax")} autoComplete="off" tabIndex={-1} aria-hidden="true" className="hidden" />
      <InquiryCheck check={check} />
      {!check.failed && errors.root?.submission && <InquiryFallback />}
      <Button
        type="submit"
        disabled={submitting || (check.enabled && !check.token)}
        className="bg-accent hover:bg-accent/90 text-accent-foreground font-body px-10"
      >
        {submitting ? "Sending..." : "Request a quote"}
      </Button>
    </form>
  );
}

// ── Wedding Form ──
function WeddingForm() {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const check = useInquiryCheck();
  const { register, handleSubmit, control, reset, setError, formState: { errors }, watch, setValue } = useForm<WeddingFormData>({
    resolver: zodResolver(weddingSchema),
    defaultValues: { add_ons: [], ceremony_time: "" },
  });

  const addOns = watch("add_ons") || [];

  const toggleAddon = (addon: string) => {
    if (addon === "None") {
      setValue("add_ons", ["None"]);
      return;
    }
    const current = addOns.filter((a) => a !== "None");
    if (current.includes(addon)) {
      setValue("add_ons", current.filter((a) => a !== addon));
    } else {
      setValue("add_ons", [...current, addon]);
    }
  };

  const onSubmit = async (data: WeddingFormData) => {
    setSubmitting(true);
    try {
      const payload = {
        ...data,
        first_name: data.bride_name,
        last_name: data.groom_name,
      };
      await submitContactInquiry("wedding", payload, check.token);
      toast({ title: "Inquiry received.", description: "We'll be in touch soon about your big day!" });
      reset();
    } catch {
      setError("root.submission", { type: "unconfirmed" });
    } finally {
      check.reset();
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
        <div className="space-y-2">
          <Label className={labelClass}>Name of Bride *</Label>
          <Input {...register("bride_name")} placeholder="Bride's Name" className={inputClass} />
          {errors.bride_name && <p className="text-sm text-destructive">{errors.bride_name.message}</p>}
        </div>
        <div className="space-y-2">
          <Label className={labelClass}>Name of Groom *</Label>
          <Input {...register("groom_name")} placeholder="Groom's Name" className={inputClass} />
          {errors.groom_name && <p className="text-sm text-destructive">{errors.groom_name.message}</p>}
        </div>
        <div className="space-y-2">
          <Label className={labelClass}>Email *</Label>
          <Input {...register("email")} type="email" placeholder="Email" className={inputClass} />
          {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
        </div>
        <div className="space-y-2">
          <Label className={labelClass}>Phone *</Label>
          <Input {...register("phone")} placeholder="Phone" className={inputClass} />
          {errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
        </div>
        <div className="space-y-2">
          <Label className={labelClass}>Wedding Date</Label>
          <Controller
            name="wedding_date"
            control={control}
            render={({ field }) => {
              const dateValue = field.value ? new Date(field.value) : undefined;
              return (
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(inputClass, "w-full justify-start text-left font-normal", !field.value && "text-muted-foreground/50")}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {field.value ? format(new Date(field.value), "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={dateValue}
                      onSelect={(date) => field.onChange(date ? format(date, "yyyy-MM-dd") : "")}
                      initialFocus
                      className={cn("p-3 pointer-events-auto")}
                    />
                  </PopoverContent>
                </Popover>
              );
            }}
          />
        </div>
        <div className="space-y-2">
          <Label className={labelClass}>Ceremony Time *</Label>
          <Controller
            name="ceremony_time"
            control={control}
            render={({ field }) => (
              <Select onValueChange={field.onChange} value={field.value}>
                <SelectTrigger className={inputClass}>
                  <SelectValue placeholder="Select time..." />
                </SelectTrigger>
                <SelectContent>
                  {TIME_OPTIONS.map((t) => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.ceremony_time && <p className="text-sm text-destructive">{errors.ceremony_time.message}</p>}
        </div>
        <div className="md:col-span-2 space-y-2">
          <Label className={labelClass}>Venue Address</Label>
          <Input {...register("venue_address")} placeholder="Full venue address" className={inputClass} />
        </div>
      </div>

      {/* Package Interest */}
      <div className="space-y-3">
        <Label className={labelClass}>Package Interest</Label>
        <Controller
          name="package_interest"
          control={control}
          render={({ field }) => (
            <RadioGroup onValueChange={field.onChange} value={field.value} className="flex flex-wrap gap-6">
              {["Bronze", "Silver", "Gold"].map((pkg) => (
                <div key={pkg} className="flex items-center gap-2">
                  <RadioGroupItem value={pkg} id={`pkg-${pkg}`} />
                  <Label htmlFor={`pkg-${pkg}`} className="font-body cursor-pointer">{pkg}</Label>
                </div>
              ))}
            </RadioGroup>
          )}
        />
      </div>

      {/* Add-ons */}
      <div className="space-y-3">
        <Label className={labelClass}>Add-ons</Label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {WEDDING_ADDONS.map((addon) => (
            <div key={addon} className="flex items-center gap-2">
              <Checkbox
                checked={addOns.includes(addon)}
                onCheckedChange={() => toggleAddon(addon)}
                id={`addon-${addon}`}
              />
              <Label htmlFor={`addon-${addon}`} className="font-body text-sm cursor-pointer">{addon}</Label>
            </div>
          ))}
        </div>
      </div>

      {/* Internet Situation */}
      <div className="space-y-3">
        <Label className={labelClass}>Internet Connectivity at Venue</Label>
        <Controller
          name="internet_situation"
          control={control}
          render={({ field }) => (
            <RadioGroup onValueChange={field.onChange} value={field.value} className="flex flex-wrap gap-6">
              {["Venue has WiFi", "No WiFi available", "Not sure"].map((opt) => (
                <div key={opt} className="flex items-center gap-2">
                  <RadioGroupItem value={opt} id={`internet-${opt}`} />
                  <Label htmlFor={`internet-${opt}`} className="font-body text-sm cursor-pointer">{opt}</Label>
                </div>
              ))}
            </RadioGroup>
          )}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
        <div className="space-y-2">
          <Label className={labelClass}>How did you hear about us?</Label>
          <Controller
            name="how_heard"
            control={control}
            render={({ field }) => (
              <Select onValueChange={field.onChange} value={field.value}>
                <SelectTrigger className={inputClass}>
                  <SelectValue placeholder="Select..." />
                </SelectTrigger>
                <SelectContent>
                  {HOW_HEARD_OPTIONS_WEDDING.map((opt) => (
                    <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label className={labelClass}>Tell me more about your special day</Label>
        <Textarea {...register("message")} placeholder="Share any details about your wedding..." className={`${inputClass} min-h-[100px]`} />
      </div>

      <input type="text" {...register("company_fax")} autoComplete="off" tabIndex={-1} aria-hidden="true" className="hidden" />
      <InquiryCheck check={check} />
      {!check.failed && errors.root?.submission && <InquiryFallback />}
      <Button
        type="submit"
        disabled={submitting || (check.enabled && !check.token)}
        className="bg-accent hover:bg-accent/90 text-accent-foreground font-body px-10"
      >
        {submitting ? "Sending..." : "Submit"}
      </Button>
    </form>
  );
}

// ── Main Contact Page ──
const Contact = () => {
  const { serviceType } = useParams<{ serviceType: string }>();
  const navigate = useNavigate();
  const currentType = (
    serviceType && serviceType in serviceConfig ? serviceType : "weddings"
  ) as ServiceType;
  const config = serviceConfig[currentType];
  const metadata = contactMetadata[currentType];
  const canonical = `https://dreamstreams.ca/contact/${currentType}`;

  return (
    <>
      <Helmet>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={metadata.title} />
        <meta property="og:description" content={metadata.description} />
        <meta property="og:url" content={canonical} />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <section className="relative py-20 md:py-28 overflow-hidden">
            {/* Decorative blobs */}
            <div
              className="absolute top-10 right-0 w-64 h-64 bg-accent/15 hidden md:block"
              style={{ borderRadius: "50% 30% 60% 40% / 40% 60% 30% 50%" }}
            />
            <div
              className="absolute bottom-0 left-0 w-48 h-48 bg-accent/10 hidden md:block"
              style={{ borderRadius: "40% 60% 30% 50% / 50% 30% 60% 40%" }}
            />
            <div
              className="absolute top-1/2 left-1/4 w-32 h-32 bg-accent/5 hidden lg:block"
              style={{ borderRadius: "60% 40% 50% 30% / 30% 50% 40% 60%" }}
            />

            <div className="container mx-auto px-4 relative z-10">
              <div className="max-w-3xl mx-auto">
                {/* Heading */}
                <div className="text-center mb-12">
                  <h1 className="font-display text-5xl md:text-6xl text-primary mb-4">
                    let's chat.
                  </h1>
                  <p className="font-body text-sm tracking-[0.25em] uppercase text-muted-foreground">
                    {config.subtitle}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-6 font-body text-primary">
                  <a href="tel:+16478329775" className="inline-flex items-center gap-2 hover:text-accent transition-colors">
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    647-832-9775
                  </a>
                  <a href="mailto:info@dreamstreams.ca" className="inline-flex items-center gap-2 hover:text-accent transition-colors">
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    info@dreamstreams.ca
                  </a>
                </div>

                {/* Service Type Selector */}
                <div className="flex justify-center mb-12">
                  <Select
                    value={currentType}
                    onValueChange={(val) => navigate(`/contact/${val}`)}
                  >
                    <SelectTrigger className="w-[300px] max-w-full border-2 border-accent bg-transparent font-body text-center">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="corporate">Corporate &amp; Community Event Inquiry</SelectItem>
                      <SelectItem value="weddings">Wedding Inquiry</SelectItem>
                      <SelectItem value="funerals">Funeral Inquiry</SelectItem>
                      <SelectItem value="other">Other Inquiry</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Form */}
                {currentType === "corporate" ? (
                  <CorporateForm />
                ) : currentType === "weddings" ? (
                  <WeddingForm />
                ) : (
                  <FuneralForm inquiryType={currentType === "funerals" ? "funeral" : "other"} />
                )}
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Contact;
