"use client";

import { useState } from "react";
import ArrowIcon from "@/components/icons/ArrowIcon";
import SearchIcon from "@/components/icons/SearchIcon";
import NavLink from "@/components/ui/NavLink";
import { links } from "@/config/site";
import { guides } from "@/data/guides";
import { stories } from "@/data/stories";
import { cn } from "@/utils/cn";

/** Everything the search can find: guides first, then stories */
const INDEX = [
  ...guides.map((guide) => ({
    label: guide.title,
    kind: "Guide",
    href: `${links.guides}/${guide.slug}`,
    words: `${guide.title} ${guide.text} ${guide.keywords}`.toLowerCase(),
  })),
  ...stories.map((story) => ({
    label: story.title,
    kind: "Story",
    href: `${links.stories}/${story.slug}`,
    words: `${story.title} ${story.text ?? ""} ${story.category}`.toLowerCase(),
  })),
];

/** Words too common to search on, so whole questions work too */
const SKIP = new Set(
  "a an and are at can do for how i in is it my of on or the to what when where with you your".split(" "),
);

function search(question) {
  const words = question
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter((word) => word.length > 1 && !SKIP.has(word));
  if (!words.length) return null;

  return INDEX.map((item) => ({ ...item, score: words.filter((word) => item.words.includes(word)).length }))
    .filter((item) => item.score)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);
}

/** The Utility question bar: suggests guides and stories while you type */
export default function GuideSearch({ className }) {
  const [question, setQuestion] = useState("");
  const [focused, setFocused] = useState(false);
  const results = search(question);
  const open = focused && results !== null;

  return (
    <search
      className={cn("relative z-20", className)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setFocused(false)}
      onKeyDown={(event) => event.key === "Escape" && setFocused(false)}
    >
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setFocused(true);
          event.currentTarget.elements.question.focus();
        }}
        className="group flex h-13 items-center rounded-full bg-paper p-1 transition-shadow duration-300 focus-within:ring-3 focus-within:ring-ink md:h-22 md:p-2.5 tablet:h-15 tablet:p-1.5"
      >
        <label htmlFor="question" className="sr-only">
          What do you need to know?
        </label>
        <input
          id="question"
          name="question"
          type="search"
          autoComplete="off"
          enterKeyHint="search"
          placeholder="What do you need to know?"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          className="h-full min-w-0 flex-1 appearance-none bg-transparent pl-4 text-body outline-none placeholder:text-muted md:pl-7.5 md:text-[1.75rem] tablet:pl-5 tablet:text-[1.1875rem] [&::-webkit-search-cancel-button]:hidden"
        />
        <button
          type="submit"
          className="grid aspect-square h-full place-items-center rounded-full bg-ink text-yellow transition-transform duration-500 ease-out-expo hover:scale-105"
        >
          <SearchIcon className="size-5 transition-transform duration-700 ease-out-expo group-hover:scale-110 group-hover:-rotate-20 md:size-6.5" />
          <span className="sr-only">Search the guides</span>
        </button>
      </form>

      <div
        role="status"
        className={cn(
          "absolute inset-x-0 top-full mt-2 origin-top rounded-photo bg-paper p-2 transition-[opacity,scale,visibility] duration-400 ease-out-expo",
          open ? "visible scale-100 opacity-100" : "invisible scale-97 opacity-0",
        )}
      >
        {results?.length ? (
          <ul>
            {results.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  className="group/result flex items-center gap-3 rounded-xl px-3 py-2.5 text-body-lg transition-colors duration-200 hover:bg-cream md:px-5 md:py-3"
                >
                  <span className="flex-1">{item.label}</span>
                  <span className="rounded-full bg-blue px-2.5 py-1.5 text-ui">{item.kind}</span>
                  <ArrowIcon className="w-5 shrink-0 transition-transform duration-500 ease-out-expo group-hover/result:translate-x-1" />
                </NavLink>
              </li>
            ))}
          </ul>
        ) : (
          <p className="px-3 py-2.5 text-body-lg md:px-5 md:py-3">
            Nothing on that yet. Try “taxi”, “temple” or “market”.
          </p>
        )}
      </div>
    </search>
  );
}
