import { useState } from "react";

import {
  Avatar,
  Button,
  Card,
  Chip,
  Label,
  SearchField,
  Separator,
  Switch,
  Tabs,
  Typography,
} from "@heroui/react";
import { ArrowLeft, Bell, House, Search, UserRound } from "lucide-react";
import { Link } from "react-router";

import { PhoneFrame } from "../components/PhoneFrame.tsx";
import { TabBar, type TabItem } from "../components/TabBar.tsx";

/** Placeholder tabs, only to show how a tab bar looks. Not the app's real tabs. */
const SAMPLE_TABS: TabItem[] = [
  { id: "one", label: "Home", icon: House },
  { id: "two", label: "Search", icon: Search },
  { id: "three", label: "Alerts", icon: Bell },
  { id: "four", label: "Profile", icon: UserRound },
];

/**
 * HeroUI's default look, at phone size, using only components that also exist
 * in HeroUI Native. Nothing here is customised yet: it is the starting point
 * the visual direction will be applied to.
 */
export function Baseline() {
  const [tab, setTab] = useState("one");

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="flex items-center gap-3 border-b border-border px-5 py-3 max-[480px]:hidden sm:px-8">
        <Link
          className="flex items-center gap-1.5 text-sm font-medium text-muted outline-none transition-colors hover:text-foreground focus-visible:text-foreground"
          to="/studio"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Board
        </Link>
        <h1 className="ml-2 flex-1 text-sm font-semibold">Component baseline</h1>
      </header>

      <main className="flex flex-1 flex-wrap items-start justify-center gap-x-14 gap-y-10 px-5 py-10 max-[480px]:p-0 sm:px-8">
        <PhoneFrame responsive tabBar={<TabBar active={tab} tabs={SAMPLE_TABS} onChange={setTab} />}>
          <div className="flex flex-col gap-7 px-5 pb-8 pt-3">
            <div className="flex flex-col gap-1">
              <Typography type="h2">Baseline</Typography>
              <Typography color="muted" type="body-sm">
                HeroUI defaults, before any customisation.
              </Typography>
            </div>

            <SearchField aria-label="Search" name="search">
              <SearchField.Group>
                <SearchField.SearchIcon />
                <SearchField.Input placeholder="Search" />
                <SearchField.ClearButton />
              </SearchField.Group>
            </SearchField>

            <Group title="Buttons">
              <div className="flex flex-col gap-2.5">
                <Button fullWidth>Primary</Button>
                <Button fullWidth variant="secondary">
                  Secondary
                </Button>
                <div className="flex gap-2.5">
                  <Button className="flex-1" variant="outline">
                    Outline
                  </Button>
                  <Button className="flex-1" variant="tertiary">
                    Tertiary
                  </Button>
                  <Button className="flex-1" variant="danger-soft">
                    Danger
                  </Button>
                </div>
              </div>
            </Group>

            <Group title="Chips">
              <div className="flex flex-wrap gap-2">
                <Chip variant="soft">Default</Chip>
                <Chip color="accent" variant="soft">
                  Accent
                </Chip>
                <Chip color="success" variant="soft">
                  Success
                </Chip>
                <Chip color="warning" variant="soft">
                  Warning
                </Chip>
                <Chip color="danger" variant="soft">
                  Danger
                </Chip>
              </div>
            </Group>

            <Group title="Tabs">
              <Tabs className="w-full">
                <Tabs.ListContainer>
                  <Tabs.List aria-label="Example tabs">
                    <Tabs.Tab id="one">
                      First
                      <Tabs.Indicator />
                    </Tabs.Tab>
                    <Tabs.Tab id="two">
                      Second
                      <Tabs.Indicator />
                    </Tabs.Tab>
                    <Tabs.Tab id="three">
                      Third
                      <Tabs.Indicator />
                    </Tabs.Tab>
                  </Tabs.List>
                </Tabs.ListContainer>
              </Tabs>
            </Group>

            <Group title="Card and avatar">
              <Card>
                <Card.Header>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <Avatar.Fallback>AB</Avatar.Fallback>
                    </Avatar>
                    <div className="min-w-0">
                      <Card.Title>Card title</Card.Title>
                      <Card.Description>Supporting line of text</Card.Description>
                    </div>
                  </div>
                </Card.Header>
                <Card.Content>
                  <p className="text-sm text-muted">
                    Body text sits here at the default size and line height.
                  </p>
                </Card.Content>
              </Card>
            </Group>

            <Group title="Switch">
              <Switch defaultSelected>
                <Switch.Control>
                  <Switch.Thumb />
                </Switch.Control>
                <Switch.Content>
                  <Label>A setting that is on</Label>
                </Switch.Content>
              </Switch>
            </Group>
          </div>
        </PhoneFrame>

        <aside className="w-full max-w-sm text-sm max-[480px]:hidden">
          <h2 className="font-semibold">What this page is</h2>
          <p className="mt-2 text-muted">
            HeroUI&apos;s default look at phone size. Every component shown also exists in HeroUI
            Native, so developers can rebuild it in the real app.
          </p>
          <Separator className="my-5" />
          <h2 className="font-semibold">Not decided yet</h2>
          <ul className="mt-2 space-y-1.5 text-muted">
            <li>Colours (the app is dark-only)</li>
            <li>Fonts and type sizes</li>
            <li>Corner radius and spacing</li>
            <li>Icon style and tab bar look</li>
            <li>Which tabs the app has (the ones shown are placeholders)</li>
          </ul>
        </aside>
      </main>
    </div>
  );
}

function Group({ children, title }: { children: React.ReactNode; title: string }) {
  return (
    <section className="flex flex-col gap-3">
      <h3 className="text-sm font-semibold">{title}</h3>
      {children}
    </section>
  );
}
