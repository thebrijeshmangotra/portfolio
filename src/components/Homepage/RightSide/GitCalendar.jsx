"use client";
import React from "react";
import GitHubCalendar from "react-github-calendar";

const GitCalendar = () => (
  <div>
    <div className="uppercase text-lg font-semibold block lg:hidden mb-10">
      Git
    </div>
    <GitHubCalendar username="grubersjoe" />
  </div>
);

export default GitCalendar;
