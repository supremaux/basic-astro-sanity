import type { ReactNode } from "react";
import { Container } from "react-bootstrap";
import Navigation from "./Navigation";

interface LayoutProps {
  children: ReactNode;
}

export default function BasicLayout({ children }: LayoutProps) {
  return (
    <>
      <Navigation />
      <Container className="mt-4">{children}</Container>
    </>
  );
}
