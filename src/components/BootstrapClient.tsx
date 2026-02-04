import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect } from "react";

export default function BootstrapClient() {
  useEffect(() => {
    // @ts-ignore
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return null;
}
