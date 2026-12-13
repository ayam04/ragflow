import { ParseDocumentType } from '@/components/layout-recognize-form-field';
import { isEmpty } from 'lodash';
import { useMemo } from 'react';
import { useWatch } from 'react-hook-form';
import {
  LanguageFormField,
  ParserMethodFormField,
  RemoveHeaderFooterFormField,
  RmdirFormField,
  TcadpFormFields,
  TwoColumnCheckFormField,
} from './common-form-fields';
import { CommonProps } from './interface';
import { DynamicPageRange } from './dynamic-page-range';
import { useSetInitialLanguage } from './use-set-initial-language';
import { buildFieldNameWithPrefix } from './utils';

/** Renders PDF parsing controls shared by canvas and dataset configuration. */
export function PdfFormFields({ prefix }: CommonProps) {
  const parseMethodName = buildFieldNameWithPrefix('parse_method', prefix);
  const parseMethod = useWatch({
    name: parseMethodName,
  });

  const languageShown = useMemo(() => {
    const method =
      typeof parseMethod === 'string' ? parseMethod.toLowerCase() : '';
    return (
      !isEmpty(parseMethod) &&
      method !== ParseDocumentType.DeepDOC.toLowerCase() &&
      method !== ParseDocumentType.PlainText.toLowerCase() &&
      method !== ParseDocumentType.TCADPParser.toLowerCase()
    );
  }, [parseMethod]);

  // Only the DeepDoc path removes TOC pages and running headers/footers. Every other
  // method accepts both flags and ignores them, so the controls are shown only where
  // the setting does something.
  const removeHeaderFooterShown = useMemo(() => {
    const method =
      typeof parseMethod === 'string' ? parseMethod.toLowerCase() : '';
    return method === ParseDocumentType.DeepDOC.toLowerCase();
  }, [parseMethod]);

  useSetInitialLanguage({ prefix, languageShown });

  return (
    <>
      <TwoColumnCheckFormField prefix={prefix} />
      <RmdirFormField prefix={prefix} />
      {removeHeaderFooterShown && (
        <RemoveHeaderFooterFormField prefix={prefix} />
      )}
      <ParserMethodFormField
        prefix={prefix}
        showMineruOptions
        layoutRecognizerField={buildFieldNameWithPrefix(
          'layout_recognizer',
          prefix,
        )}
      />
      <DynamicPageRange prefix={prefix} />

      {languageShown && <LanguageFormField prefix={prefix}></LanguageFormField>}
      <TcadpFormFields prefix={prefix} />
    </>
  );
}
