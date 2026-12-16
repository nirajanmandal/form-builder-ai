import { ComponentRegistry } from "@json-render/react";
import { WaiverRoot } from "./WaiverRoot";
import { WaiverHeader } from "./WaiverHeader";
import { WaiverFooter } from "./WaiverFooter";
import { SectionsContainer, Section, SectionHeader, SectionImage, SectionContent, FieldsContainer } from "./SectionComponents";
import { TextField, EmailField, PhoneField, DateField, CheckboxField, ParagraphField, SelectField, RadioField, CheckboxGroupField, AgeField, FileField, InlineField, SignatureField } from "./FieldComponents";

export const waiverComponentRegistry: ComponentRegistry = {
  WaiverRoot,
  WaiverHeader,
  WaiverFooter,
  SectionsContainer,
  Section,
  SectionHeader,
  SectionImage,
  SectionContent,
  FieldsContainer,
  TextField,
  EmailField,
  PhoneField,
  DateField,
  CheckboxField,
  ParagraphField,
  SelectField,
  RadioField,
  CheckboxGroupField,
  AgeField,
  FileField,
  InlineField,
  SignatureField,
};
