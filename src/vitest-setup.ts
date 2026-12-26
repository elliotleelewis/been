import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// Testing Library only does this by itself when the suite runs with `globals`, which it does not.
// It matters most to the globe: a map left mounted goes on drawing, in software and through the one
// GPU process every spec file shares, which can starve another file's map of frames until it times out.
// oxlint-disable-next-line require-top-level-describe -- It applies to every spec file.
afterEach(() => {
	cleanup();
});
