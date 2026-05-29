import { render, screen } from "@testing-library/react";
import App from "./App";

jest.mock("framer-motion", () => {
  const React = require("react");
  const motion = new Proxy(
    {},
    {
      get: (_target, prop) => {
        const Tag = String(prop);
        return React.forwardRef(
          (
            { children, ...props }: { children?: React.ReactNode },
            ref: React.Ref<HTMLElement>
          ) =>
            React.createElement(Tag, { ...props, ref }, children)
        );
      },
    }
  );
  return {
    motion,
    AnimatePresence: ({ children }: { children?: React.ReactNode }) => <>{children}</>,
    useScroll: () => ({ scrollYProgress: { get: () => 0 } }),
    useTransform: () => ({ get: () => 0 }),
    useInView: () => true,
  };
});

test("affiche le family office Meridian Legacy", () => {
  render(<App />);
  const heading = screen.getAllByText(/Meridian Legacy/i);
  expect(heading.length).toBeGreaterThan(0);
});
