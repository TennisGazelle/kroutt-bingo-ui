import tsParser from '@typescript-eslint/parser';
import react from 'eslint-plugin-react';

const noMultipleJsxTagsPerLine = {
  meta: {
    type: 'layout',
    fixable: 'whitespace',
    schema: [],
    messages: {
      oneTag: 'Keep JSX tags on separate lines.',
    },
  },
  create(context) {
    function checkChildren(node) {
      const jsxChildren = node.children.filter((child) => child.type === 'JSXElement');
      for (const child of jsxChildren) {
        if (child.loc.start.line === node.loc.start.line) {
          context.report({
            node: child,
            messageId: 'oneTag',
            fix(fixer) {
              return fixer.insertTextBefore(child, '\n');
            },
          });
        }
      }

      for (let index = 1; index < jsxChildren.length; index += 1) {
        const previous = jsxChildren[index - 1];
        const child = jsxChildren[index];
        if (child.loc.start.line === previous.loc.start.line) {
          context.report({
            node: child,
            messageId: 'oneTag',
            fix(fixer) {
              return fixer.insertTextBefore(child, '\n');
            },
          });
        }
      }
    }

    return { JSXElement: checkChildren };
  },
};

export default [
  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: {
      parser: tsParser,
      parserOptions: { ecmaFeatures: { jsx: true }, sourceType: 'module' },
    },
    plugins: {
      react,
      local: { rules: { 'no-multiple-jsx-tags-per-line': noMultipleJsxTagsPerLine } },
    },
    settings: { react: { version: 'detect' } },
    rules: {
      'local/no-multiple-jsx-tags-per-line': 'error',
    },
  },
];
