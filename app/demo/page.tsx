"use client";

import { useState } from "react";
import { Demo } from "../components/demo/Demo";

export default function DemoPage() {
  return (
    <div className="flex flex-col items-center justify-start p-4 m-4">
      <Demo></Demo>
    </div>
  );
}
