// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import "@testing-library/jest-dom";

jest.mock("framer-motion", () => {
  const React = require("react");
  const createMotion = (tag) =>
    React.forwardRef((props, ref) => {
      const {
        children,
        initial,
        animate,
        exit,
        whileInView,
        whileHover,
        whileTap,
        transition,
        viewport,
        ...rest
      } = props;
      return React.createElement(tag, { ...rest, ref }, children);
    });

  return {
    motion: new Proxy({}, { get: (_, key) => createMotion(key) }),
    AnimatePresence: ({ children }) => children,
    useReducedMotion: () => false,
  };
});
