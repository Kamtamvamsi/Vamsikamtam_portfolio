"use client";

import GitHubCalendar from "react-github-calendar";

export default function GithubGraph() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold mb-10">
          GitHub Contributions
        </h2>

        <GitHubCalendar username="YOUR_GITHUB_USERNAME" />
      </div>
    </section>
  );
}