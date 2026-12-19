import React, { useMemo } from 'react';
import { renderLatex, renderRichMath } from '../utils/math';

interface MathTextProps {
  text: string;
  className?: string;
  as?: 'span' | 'p' | 'div';
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '', as = 'span' }) => {
  const html = useMemo(() => renderRichMath(text), [text]);
  const Tag = as;
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />;
};

interface FormulaBlockProps {
  formula: string;
  display?: boolean;
  className?: string;
}

export const FormulaBlock: React.FC<FormulaBlockProps> = ({
  formula,
  display = true,
  className = '',
}) => {
  const html = useMemo(() => renderLatex(formula, display), [formula, display]);
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
};
