import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function FormComment() {
  return (
    <FieldSet className="w-full p-12 bg-accent">
      <FieldGroup className="font-mono">
        <Field>
          <FieldLabel htmlFor="name" className="text-lg" >Name *</FieldLabel>
          <Input id="username" type="text" placeholder="Max Leiter" autoComplete="name"/>
          <FieldDescription>
            Choose a unique username for your account.
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="password" className="text-lg">Password *</FieldLabel>
          <FieldDescription>
            Must be at least 8 characters long.
          </FieldDescription>
          <Input id="password" type="password" placeholder="••••••••" />
        </Field>
        <Field>
          <FieldLabel htmlFor="feedback" className="text-lg">Feedback *</FieldLabel>
          <Textarea
            id="feedback"
            placeholder="Your feedback helps us improve..."
            rows={4}
          />
          <FieldDescription>
            Share your thoughts about our service.
          </FieldDescription>
        </Field>
      </FieldGroup>
      <Button className={"bg-primary text-primary-foreground w-fit rounded-sm! py-6! px-6 font-mono text-base"}>Send Feedback</Button>
    </FieldSet>
  )
}
