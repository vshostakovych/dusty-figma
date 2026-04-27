import React from "react";
import { Button } from "./Button";

export default {
  title: "Components/Button",
  component: Button,
};

export const AllVariants = () => (
  <div className="flex flex-wrap gap-3 p-6">
    <Button variant="primary">Primary</Button>
    <Button variant="secondary">Secondary</Button>
    <Button variant="outline">Outline</Button>
    <Button variant="ghost">Ghost</Button>
    <Button variant="danger">Danger</Button>
  </div>
);

export const Sizes = () => (
  <div className="flex flex-wrap items-center gap-3 p-6">
    <Button size="sm">Small</Button>
    <Button size="md">Medium</Button>
    <Button size="lg">Large</Button>
  </div>
);

export const States = () => (
  <div className="flex flex-wrap gap-3 p-6">
    <Button>Default</Button>
    <Button disabled>Disabled</Button>
    <Button loading>Loading</Button>
  </div>
);

export const WithIcons = () => (
  <div className="flex flex-wrap gap-3 p-6">
    <Button
      leftIcon={
        <svg viewBox="0 0 16 16" fill="currentColor">
          <path d="M8 2a6 6 0 100 12A6 6 0 008 2zm1 9H7V7h2v4zm0-5H7V4h2v2z" />
        </svg>
      }
    >
      With Left Icon
    </Button>
    <Button
      variant="outline"
      rightIcon={
        <svg viewBox="0 0 16 16" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M4.22 4.22a.75.75 0 011.06 0L8 6.94l2.72-2.72a.75.75 0 111.06 1.06L9.06 8l2.72 2.72a.75.75 0 11-1.06 1.06L8 9.06l-2.72 2.72a.75.75 0 01-1.06-1.06L6.94 8 4.22 5.28a.75.75 0 010-1.06z"
          />
        </svg>
      }
    >
      With Right Icon
    </Button>
  </div>
);

export const FullWidth = () => (
  <div className="p-6 max-w-sm">
    <Button fullWidth>Full Width</Button>
  </div>
);
