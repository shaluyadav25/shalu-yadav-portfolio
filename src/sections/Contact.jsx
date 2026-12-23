import { useState } from 'react'
import { useForm } from 'react-hook-form'
import {
  AlertCircle,
  Check,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/icons/BrandIcons'
import { SectionHeading } from '@/components/SectionHeading'
import { Button } from '@/components/ui/button'
import { Input, Label, Textarea } from '@/components/ui/form-primitives'
import { SpotlightCard } from '@/components/ui/spotlight-card'
import { PROFILE } from '@/data/profile'

export function Contact() {
  const [preparedDraft, setPreparedDraft] = useState(null)
  const [copied, setCopied] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      fullName: '',
      email: '',
      subject: '',
      message: '',
    },
  })

  const onSubmit = async (values) => {
    await new Promise((resolve) => setTimeout(resolve, 350))
    const body = `Hi Shalu,\n\n${values.message}\n\nBest regards,\n${values.fullName} (${values.email})`
    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      values.subject
    )}&body=${encodeURIComponent(body)}`

    setPreparedDraft({
      ...values,
      mailtoHref,
      formattedText: `To: ${PROFILE.email}\nSubject: ${values.subject}\nFrom: ${values.fullName} <${values.email}>\n\n${values.message}`,
    })
  }

  const handleCopyDraft = async () => {
    if (!preparedDraft) return
    try {
      await navigator.clipboard.writeText(preparedDraft.formattedText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API unavailable in restricted contexts.
    }
  }

  const contactCards = [
    {
      label: 'Email',
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: 'GitHub',
      value: 'github.com/shaluyadav25',
      href: PROFILE.githubUrl,
      icon: GithubIcon,
      external: true,
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/shaluyadav25',
      href: PROFILE.linkedinUrl,
      icon: LinkedinIcon,
      external: true,
    },
    {
      label: 'Location',
      value: PROFILE.location,
      href: null,
      icon: MapPin,
      external: false,
    },
  ]

  return (
    <section id="contact" className="border-t border-border/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Work Together"
          subtitle="Have an opportunity or project in mind? I'd love to hear from you."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Contact Info Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {contactCards.map((item) => {
              const Icon = item.icon
              return (
                <SpotlightCard key={item.label} className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-elevated text-accent-text">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.external ? '_blank' : undefined}
                          rel={item.external ? 'noreferrer' : undefined}
                          className="mt-1 block break-words text-sm font-medium text-foreground transition-colors hover:text-accent-text sm:text-base"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="mt-1 text-sm font-medium text-foreground sm:text-base">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              )
            })}
          </div>

          {/* Right: Validated Contact Form */}
          <div className="lg:col-span-7">
            <SpotlightCard className="p-6 sm:p-8">
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input
                      id="fullName"
                      type="text"
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.fullName)}
                      {...register('fullName', {
                        required: 'Please enter your full name.',
                        minLength: {
                          value: 2,
                          message: 'Name must be at least 2 characters.',
                        },
                      })}
                    />
                    {errors.fullName && (
                      <p role="alert" className="flex items-center gap-1.5 text-xs text-red-400">
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>{errors.fullName.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      {...register('email', {
                        required: 'Please enter your email address.',
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: 'Please enter a valid email address.',
                        },
                      })}
                    />
                    {errors.email && (
                      <p role="alert" className="flex items-center gap-1.5 text-xs text-red-400">
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>{errors.email.message}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    type="text"
                    placeholder="Full Stack Developer Opportunity"
                    aria-invalid={Boolean(errors.subject)}
                    {...register('subject', {
                      required: 'Please add a subject.',
                      minLength: {
                        value: 3,
                        message: 'Subject must be at least 3 characters.',
                      },
                    })}
                  />
                  {errors.subject && (
                    <p role="alert" className="flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{errors.subject.message}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Share details about the role, project scope, or timeline..."
                    aria-invalid={Boolean(errors.message)}
                    {...register('message', {
                      required: 'Please enter a message.',
                      minLength: {
                        value: 10,
                        message: 'Message should be at least 10 characters.',
                      },
                    })}
                  />
                  {errors.message && (
                    <p role="alert" className="flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{errors.message.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <Button type="submit" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Preparing Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-muted-foreground">
                    Static site mode: validates input and prepares your email draft directly.
                  </p>
                </div>

                {preparedDraft && (
                  <div
                    role="status"
                    className="rounded-xl border border-accent/35 bg-accent-soft p-4 text-sm"
                  >
                    <p className="font-medium text-foreground">
                      Message validated and ready to send.
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      No backend mail server is connected to this portfolio yet, so your message has not been transmitted automatically. Choose an option below to deliver it:
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      <Button asChild size="sm">
                        <a href={preparedDraft.mailtoHref}>
                          <Mail className="h-3.5 w-3.5" />
                          <span>Open in Email App</span>
                        </a>
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={handleCopyDraft}
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-500" />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy Formatted Message</span>
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                )}
              </form>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  )
}
