import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Textarea } from "../ui/textarea";

interface InputGroupProps extends React.ComponentProps<"input"> {
  element: "input" | "textarea";
  label?: string;
  icon?: React.ReactNode | string;
  classNameLabel?: string;
  classNameField?: string;
  classNameInput?: string;
  caption?: string;
  error?: string;
}

export function InputInlineStart({
  element,
  label,
  icon,
  caption,
  classNameLabel,
  classNameField,
  classNameInput,
  error,
  ...props
}: InputGroupProps & React.ComponentProps<"textarea">) {
  return (
    (element === "input" && (
      <Field className={`w-full text-start ${props.hidden && "hidden"}`}>
        <FieldLabel className={`${classNameLabel!} text-base`} htmlFor={props.id}>
          {props.required && label?.length ? (
            <>
              {label} <b className="text-destructive">*</b>
            </>
          ) : (
            label
          )}
        </FieldLabel>
        <InputGroup
          hidden={props.hidden}
          className={`${classNameField ? classNameField : "bg-white min-h-10.5"} rounded-none text-base leading-6  w-full flex items-center transition-all duration-100 ease-in border border-border`}
        >
          <InputGroupInput
            id={props.id}
            aria-invalid={error ? true : false}
            className={`h-full w-full text-base! font-mono ${classNameInput}`}
            {...props}
            name={props.name}
          />
          <InputGroupAddon align="inline-end">{icon}</InputGroupAddon>
        </InputGroup>
        <FieldDescription className={`text-start h-6 text-xs ${error ? "text-destructive" : "text-muted-foreground"}`}>
          {error ? error : caption}
        </FieldDescription>
      </Field>
    )) ||
    (element === "textarea" && (
      <Field className={`w-full text-start ${classNameField}`}>
        <FieldLabel className={classNameLabel!} htmlFor={props.name}>
          {props.required && label?.length ? (
            <>
              {label} <b className="text-destructive">*</b>
            </>
          ) : (
            label
          )}
        </FieldLabel>
        <Textarea
          rows={10}
          {...props}
          name={props.name}
          className={`${classNameInput ? classNameInput : "bg-white"} w-full h-52`}
        />
        <FieldDescription className={`text-start h-6 text-xs ${error ? "text-destructive" : "text-muted-foreground"}`}>
          {error ? error : caption}
        </FieldDescription>
      </Field>
    ))
  );
}
