import type { Preview } from '@storybook/react-vite';
import '../packages/tokens/dist/css/artroom.css';

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Paper',
      toolbar: {
        title: 'Paper',
        icon: 'paintbrush',
        items: [
          { value: 'light', title: 'Cream paper' },
          { value: 'dark', title: 'Night paper' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (Story, context) => (
      <div
        data-theme={context.globals.theme}
        style={{
          background: 'var(--ar-color-bg-canvas)',
          color: 'var(--ar-color-text-default)',
          fontFamily: 'var(--ar-edition-font-body)',
          padding: 32,
          minHeight: '100vh', boxSizing: 'border-box',
        }}
      >
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: 'fullscreen',
    controls: { expanded: true },
    a11y: { test: 'error' },
  },
};
export default preview;
