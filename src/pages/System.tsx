import { type CSSProperties, type ReactNode, useEffect, useState } from "react";

import "@fontsource-variable/manrope/index.css";
import { Input, InputOTP, Label, Switch, TextField } from "@heroui/react";
import { ArrowLeft, Check, Copy } from "lucide-react";
import { Link } from "react-router";

import "../screens/auth/auth.css";
import { AppleLogo, BackButton } from "../screens/auth/parts.tsx";
import { Dock } from "../screens/home/Dock.tsx";
import "../screens/home/brief.css";
import "../screens/home/home.css";
import { GLASS_NAMES, Glass, type Tone } from "../screens/home/icons.tsx";
import { Disc, Press, Tag } from "../screens/home/parts.tsx";
import { PEOPLE } from "../screens/memory/data.ts";
import "../screens/memory/memory-more.css";
import "../screens/memory/memory.css";
import { Face, Mark, OweTag, Pick } from "../screens/memory/parts.tsx";
import "./system.css";

/**
 * The design system: /studio/system.
 *
 * One page a developer reads before building. Every value here is the one the
 * screens really use, and every component example is the live component from
 * the screens, not a drawing of it. Each one names the HeroUI Native component
 * to start from, so nothing that HeroUI already has gets built from scratch.
 */

const NAV = [
  ["start", "Start here"],
  ["colour", "Colour"],
  ["type", "Type"],
  ["space", "Spacing and layout"],
  ["shape", "Shape"],
  ["light", "Light and glass"],
  ["icons", "Icons"],
  ["components", "Components"],
  ["custom", "Built by hand"],
  ["motion", "Motion"],
  ["access", "Accessibility"],
] as const;

export function System() {
  const [at, setAt] = useState<string>("start");
  // Sample text in the two fields, so they are shown filled in but can still be typed in.
  const [name, setName] = useState("alex");
  const [code, setCode] = useState("482");

  useEffect(() => {
    document.title = "Design system · SlickMem";
  }, []);

  // The side list follows the part of the page being read: the last part whose top has passed the upper third.
  useEffect(() => {
    const follow = () => {
      let current: string = NAV[0][0];
      for (const [id] of NAV) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.3) current = id;
      }
      setAt(current);
    };
    follow();
    window.addEventListener("scroll", follow, { passive: true });
    return () => window.removeEventListener("scroll", follow);
  }, []);

  return (
    <div className="ds">
      <aside className="ds-side">
        <Link className="ds-back" to="/studio">
          <ArrowLeft aria-hidden="true" className="size-4" />
          Board
        </Link>
        <nav aria-label="Design system">
          {NAV.map(([id, label]) => (
            <a key={id} aria-current={at === id ? "true" : undefined} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
      </aside>

      <main className="ds-main">
        <header className="ds-hero" id="start">
          <div aria-hidden="true" className="ds-hero__glow" />
          <h1>SlickMem design system</h1>
          <p>
            Everything the screens are made of: colour, type, spacing, shape, light, icons and components. The values
            are the real ones, and the examples are the live components from the screens.
          </p>
          <div className="ds-rules">
            <Rule n="1" title="Start from HeroUI Native">
              Each component below names its HeroUI Native match. Use that component and restyle it. Do not rebuild a
              button, field or switch from nothing.
            </Rule>
            <Rule n="2" title="Set the tokens once">
              HeroUI Native is styled with Tailwind class names and theme variables, the same idea as HeroUI on the web.
              Put the colours, radii and font below into the theme, then the components pick them up.
            </Rule>
            <Rule n="3" title="Build by hand only what is listed">
              A short list of pieces has no HeroUI match (the bottom bar, the globe, the backgrounds). Those are the
              only custom work.
            </Rule>
          </div>
          <dl className="ds-facts">
            <Fact k="Design canvas" v="390 × 844 pt" />
            <Fact k="Theme" v="Dark only" />
            <Fact k="Typeface" v="Manrope" />
            <Fact k="Web library here" v="HeroUI v3" />
            <Fact k="Build it with" v="HeroUI Native" />
          </dl>
        </header>

        <Part
          id="colour"
          lede="Black background, white text at three strengths, one blue. Colour arrives as light, never as flat fills."
          title="Colour"
        >
          <Group title="Background">
            <Swatch name="--bg" use="Every app screen" value="#000000" />
            <Swatch name="--bg (sign up)" use="Sign up, log in and setup" value="#01030c" />
          </Group>
          <Group title="Blue">
            <Swatch name="--blue" use="Main colour: primary button, switch on, open tab" value="#2c68ff" />
            <Swatch name="--blue-hi" use="Lit edges, highlights, blue text on black" value="#8cb8ff" />
            <Swatch name="--blue-deep" use="Deep end of blue gradients" value="#1440e6" />
            <Swatch name="link" use="Text links inside lists" value="#a9caff" />
          </Group>
          <Group title="Text">
            <Swatch alpha={0.96} name="--ink" use="Titles and main text" value="#ffffff" />
            <Swatch alpha={0.68} name="--ink-2" use="Second line, descriptions" value="#ffffff" />
            <Swatch alpha={0.52} name="--ink-3" use="Quiet notes, large only" value="#ffffff" />
          </Group>
          <Group title="Lines">
            <Swatch plain alpha={0.14} name="--edge" use="Bright top edge of glass" value="#ffffff" />
            <Swatch plain alpha={0.08} name="--hair" use="Hairline around glass, dividers" value="#ffffff" />
          </Group>
          <Group title="Meaning">
            <Swatch name="--amber" use="Needs you soon: due dates, reminders" value="#ffc978" />
            <Swatch name="--green" use="Good news: saved money, done" value="#7fe3ae" />
            <Swatch name="--red" use="Problems: failed, overdue" value="#ff9a9a" />
          </Group>
          <Note>
            The number on each swatch is its contrast against the black background. 4.5 or more passes for normal text,
            3 or more for large text and icons. Click a swatch to copy its value.
          </Note>
        </Part>

        <Part
          id="type"
          lede="One family, Manrope, in four weights: 400, 500, 600 and 700. Numbers that line up in columns use tabular figures."
          title="Type"
        >
          <div className="ds-type sm home-a">
            {TYPE.map((t) => (
              <div key={t.role} className="ds-type__row">
                <div className="ds-type__meta">
                  <b>{t.role}</b>
                  <span>{t.spec}</span>
                  <span>{t.where}</span>
                </div>
                <p style={t.style}>{t.sample}</p>
              </div>
            ))}
          </div>
          <Note>
            Letter spacing is tight on purpose: about -4% on titles and -1% on body text. Keep it when moving to React
            Native, where the default is looser.
          </Note>
        </Part>

        <Part
          id="space"
          lede="Spacing steps in small even numbers. Most gaps are 8, 10, 12 or 14."
          title="Spacing and layout"
        >
          <div className="ds-scale">
            {[4, 6, 8, 10, 12, 14, 16, 20, 24].map((n) => (
              <div key={n}>
                <i style={{ width: n, height: n }} />
                <b>{n}</b>
              </div>
            ))}
          </div>
          <Table
            head={["What", "Value", "Note"]}
            rows={[
              ["Design canvas", "390 × 844 pt", "iPhone 15 size. Layouts stretch in width, lists scroll in height."],
              ["Side margin, app screens", "20", "Left and right of all content"],
              ["Side margin, sign up and setup", "24", "A little more air around one decision"],
              ["Top safe area", "54", "Status bar. Use the device's real safe area."],
              ["Bottom safe area", "34", "Home indicator. Use the device's real safe area."],
              ["Gap between sections", "28 to 32", "A section title sits 12 above its content"],
              ["Gap between rows in a list", "10 to 14", ""],
              ["Smallest tap area", "44 × 44", "Every button, even when its picture is smaller"],
            ]}
          />
        </Part>

        <Part
          id="shape"
          lede="Everything pressable is a full pill. Cards are generously round. The one exception is the text field at sign up."
          title="Shape"
        >
          <div className="ds-shapes">
            {SHAPES.map((s) => (
              <div key={s.name}>
                <span>
                  <i style={{ borderRadius: s.r, width: s.w, height: s.h }} />
                </span>
                <b>{s.name}</b>
                <code>{s.value}</code>
                <em>{s.use}</em>
              </div>
            ))}
          </div>
          <Table
            head={["Piece", "Height"]}
            rows={[
              ["Main button", "48 (56 at sign up and setup)"],
              ["Round icon button", "44"],
              ["Text field", "56"],
              ["Search bar", "54"],
              ["Filter pill", "38"],
              ["Two-way switch option", "36"],
              ["Small tag", "22 to 24"],
              ["Bottom bar", "Tab icons 20. Slick button 42, in a 54 well."],
            ]}
          />
        </Part>

        <Part id="light" lede="Surfaces look lit from above. Two rules keep it clean." title="Light and glass">
          <div className="ds-two">
            <Stage>
              <div className="sm-glass" style={{ padding: 18, width: 260 }}>
                <p className="sm-row__name">Glass card</p>
                <p className="sm-row__why" style={{ whiteSpace: "normal" }}>
                  Bright top edge, hairline all round, soft blur of what is behind.
                </p>
              </div>
            </Stage>
            <div className="ds-list">
              <p>
                <b>Light stays inside its own card.</b> A glow never spills over a neighbour or over text.
              </p>
              <p>
                <b>Cast shadows are plain dark.</b> No coloured shadows under cards.
              </p>
              <p>
                <b>Glass</b> is a top-to-bottom white fade (8.5% to 3%), a 14% white line on the top edge, an 8% line
                all round, and a 24 pt blur of the background.
              </p>
              <p>
                <b>On a phone</b> blur is costly. Use it for the bottom bar and the few floating cards; elsewhere the
                same fade without blur looks nearly identical on black.
              </p>
              <p>
                <b>Grain.</b> A faint noise layer (7%) sits over the big gradients so they do not show bands.
              </p>
            </div>
          </div>
          <Code title="Glass card">{GLASS_CSS}</Code>
          <Code title="Main button">{BUTTON_CSS}</Code>
          <Code title="Sky behind a screen's title">{SKY_CSS}</Code>
        </Part>

        <Part id="icons" lede="Three kinds of picture, each from one source." title="Icons">
          <Table
            head={["Kind", "Source", "On a phone"]}
            rows={[
              [
                "App icons (two-layer glass)",
                "nucleo-glass, free set",
                "They are SVGs with gradients. Draw them with react-native-svg.",
              ],
              ["Small arrows and ticks", "Lucide", "lucide-react-native is the same set."],
              [
                "App and brand logos",
                "The brand's real mark, dark-mode version",
                "Never redraw or stand in for a logo. All are in src/screens/setup/logos.tsx.",
              ],
            ]}
          />
          <h3 className="ds-h3">The five lightings of one icon</h3>
          <div className="ds-tones sm home-a">
            {TONES.map((t) => (
              <div key={t.tone} data-on={t.on}>
                <span>
                  <Glass name="memory" size={28} tone={t.tone} />
                </span>
                <b>{t.tone}</b>
                <em>{t.use}</em>
              </div>
            ))}
          </div>
          <h3 className="ds-h3">Every icon in the app</h3>
          <div className="ds-icons sm home-a">
            {GLASS_NAMES.map((name) => (
              <div key={name}>
                <Glass name={name} size={24} />
                <span>{name}</span>
              </div>
            ))}
          </div>
          <Note>
            Sizes in use: 20 in the bottom bar, 22 in the search bar, 24 as the default, 12 to 16 inside small round
            chips.
          </Note>
        </Part>

        <Part
          id="components"
          lede="Each one is the live component from the screens. The blue label is the HeroUI Native component to build it from."
          title="Components"
        >
          <Comp
            changed="Height, pill shape, and the lit gradient. Press moves it down 1 pt and dims it slightly."
            name="Button"
            native="Button"
            spec="48 tall (56 at sign up) · 600 15 · radius full · padding 20"
          >
            <Stage theme="onb">
              <div className="ds-stack" style={{ width: 300 }}>
                <Press className="sm-btn sm-btn--primary">Continue</Press>
                <Press className="sm-btn sm-btn--white">
                  <AppleLogo />
                  Continue with Apple
                </Press>
                <Press className="sm-btn sm-btn--dark">I already have an account</Press>
                <Press isDisabled className="sm-btn sm-btn--primary">
                  Disabled
                </Press>
              </div>
            </Stage>
          </Comp>

          <Comp
            changed="A 44 pt glass circle. Used for Back and the small actions at the top of a screen."
            name="Icon button"
            native="Button (icon only)"
            spec="44 × 44 · radius full · icon 20"
          >
            <Stage>
              <div className="ds-line">
                <BackButton onPress={() => {}} />
                <Press isIconOnly aria-label="Alerts" className="sm-icon">
                  <span className="sm-glyph" style={{ width: 22, height: 22 }}>
                    <Glass name="bell" size={22} />
                  </span>
                </Press>
                <Press isIconOnly aria-label="Search" className="sm-icon">
                  <span className="sm-glyph" style={{ width: 22, height: 22 }}>
                    <Glass name="search" size={22} />
                  </span>
                </Press>
              </div>
            </Stage>
          </Comp>

          <Comp
            changed="No fill for a plain link. The small pill is for one action on a row, like Undo."
            name="Text link and small action"
            native="LinkButton, or Button"
            spec="30 to 32 tall · 600 13 · link colour #a9caff"
          >
            <Stage>
              <div className="ds-line">
                <Press className="sm-link">Resend code</Press>
                <Press className="m-link">See the answer</Press>
                <Press className="m-undo">Undo</Press>
                <Press className="m-undo m-undo--amber">Reconnect</Press>
              </div>
            </Stage>
          </Comp>

          <Comp
            changed="Dark glass fill, 18 radius, label above. The edge turns blue when it is being typed in."
            name="Text field"
            native="TextField + Label + Input"
            spec="56 tall · 500 16 · radius 18 · padding 18"
          >
            <Stage theme="onb">
              <div style={{ width: 300 }}>
                <TextField className="onb-field" name="ds-username" value={name} onChange={setName}>
                  <Label className="onb-label">Username</Label>
                  <Input className="onb-input" placeholder="alex" />
                </TextField>
              </div>
            </Stage>
          </Comp>

          <Comp
            changed="Six boxes in two groups of three. The box being typed in is lit blue."
            name="Code field"
            native="InputOTP"
            spec="6 digits · numbers only"
          >
            <Stage theme="onb">
              <div style={{ width: 330 }}>
                <InputOTP aria-label="6-digit code" className="onb-otp" maxLength={6} value={code} onChange={setCode}>
                  <InputOTP.Group>
                    <InputOTP.Slot index={0} />
                    <InputOTP.Slot index={1} />
                    <InputOTP.Slot index={2} />
                  </InputOTP.Group>
                  <InputOTP.Separator />
                  <InputOTP.Group>
                    <InputOTP.Slot index={3} />
                    <InputOTP.Slot index={4} />
                    <InputOTP.Slot index={5} />
                  </InputOTP.Group>
                </InputOTP>
              </div>
            </Stage>
          </Comp>

          <Comp
            changed="A full pill with the glass search icon on the left and a result count on the right."
            name="Search bar"
            native="SearchField (or TextField + Input)"
            spec="54 tall · radius full · icon 22"
          >
            <Stage>
              <div style={{ width: 330 }}>
                <TextField aria-label="Search" className="m-search">
                  <Glass name="search" size={22} />
                  <Input className="m-search__input" placeholder="Search 286 talks" />
                </TextField>
              </div>
            </Stage>
          </Comp>

          <Comp
            changed="Only the colours: blue when on, 16% white when off."
            name="Switch"
            native="Switch"
            spec="HeroUI default size"
          >
            <Stage>
              <div className="ds-line">
                <Switch defaultSelected aria-label="On" className="m-toggle">
                  <Switch.Content>
                    <Switch.Control>
                      <Switch.Thumb />
                    </Switch.Control>
                  </Switch.Content>
                </Switch>
                <Switch aria-label="Off" className="m-toggle">
                  <Switch.Content>
                    <Switch.Control>
                      <Switch.Thumb />
                    </Switch.Control>
                  </Switch.Content>
                </Switch>
              </div>
            </Stage>
          </Comp>

          <Comp
            changed="Two equal halves in a pill; a glass thumb slides under the chosen one."
            name="Two-way switch"
            native="Tabs"
            spec="options 36 tall, equal width · 600 13"
          >
            <Stage>
              <div className="ds-line">
                <TwoWay />
              </div>
            </Stage>
          </Comp>

          <Comp
            changed="One is always chosen. The chosen pill is lit; a count can follow the word."
            name="Filter pills"
            native="Button (toggle), one row"
            spec="38 tall · 600 13.5 · gap 8 · scrolls sideways"
          >
            <Stage>
              <Filters />
            </Stage>
          </Comp>

          <Comp
            changed="Tiny, never pressable. Colour carries the meaning, and the word always says it too."
            name="Tags"
            native="Chip"
            spec="22 to 24 tall · 600 11 to 11.5 · radius full"
          >
            <Stage>
              <div className="ds-line">
                <Tag kind="promise" />
                <Tag kind="date" />
                <Tag kind="reply" />
                <OweTag kind="you-owe" />
                <OweTag kind="owes-you" />
                <OweTag kind="reach-out" />
              </div>
            </Stage>
          </Comp>

          <Comp
            changed="Always a real photo, never initials. The ring around a person shows how recently you talked; it is a drawn circle, not part of HeroUI."
            name="Avatar"
            native="Avatar"
            spec="44 default · ring adds 5 each side · amber ring when they need something"
          >
            <Stage>
              <div className="ds-line">
                <Disc initials="AM" name="Alex" photo="/avatars/alex.jpg" tone={["#2c68ff", "#1440e6"]} />
                <Face person={PEOPLE.maya} />
                <Face person={PEOPLE.jordan} tone="amber" />
                <Face person={PEOPLE.sam} size={32} />
              </div>
            </Stage>
          </Comp>

          <Comp
            changed="A small glass circle holding the real logo of the app something came from."
            custom
            name="Source mark"
            native="a plain round view"
            spec="28 to 40 · logo fills about 56%"
          >
            <Stage>
              <div className="ds-line">
                <Mark origin={{ logo: "github", from: "" }} />
                <Mark origin={{ logo: "uber", from: "" }} />
                <Mark origin={{ logo: "strava", from: "" }} />
                <Mark origin={{ icon: "doc", from: "" }} />
              </div>
            </Stage>
          </Comp>

          <Comp
            changed="The glass recipe from Light and glass. Tiles on the Memory hub are this card at half width."
            name="Card"
            native="Card, or Surface"
            spec="radius 30 · padding 16 to 18"
          >
            <Stage>
              <div className="sm-glass" style={{ padding: 16, width: 300 }}>
                <p className="sm-row__name">Con Edison</p>
                <p className="sm-row__why">$86.40 is due Monday</p>
                <i aria-hidden="true" className="m-meter" style={{ marginTop: 12 }}>
                  <u style={{ width: "72%" }} />
                </i>
              </div>
            </Stage>
          </Comp>

          <Comp
            changed="Four tabs, two each side of the Slick button, which sits in a shallow well. The open tab's icon is lit blue; the others are dim."
            custom
            name="Bottom bar"
            native="the navigation library's tab bar"
            spec="icons 20 · Slick button 42 in a 54 well · floats above the content"
          >
            <Stage wide>
              <div className="ds-dock">
                <Dock active="memory" />
              </div>
            </Stage>
          </Comp>
        </Part>

        <Part
          id="custom"
          lede="These have no HeroUI component. They are the only pieces that need custom work."
          title="Built by hand"
        >
          <Table
            head={["Piece", "Where", "How to approach it"]}
            rows={[
              ["Bottom bar with the Slick button", "Every main screen", "A custom tab bar for the navigation library"],
              ["Navigation bar, Back, screen changes", "Everywhere", "The navigation library"],
              ["Spinning globe", "Memory", "A canvas drawing here. Rebuild with Skia or a pre-rendered loop."],
              [
                "Silk and planet backgrounds",
                "Splash, Welcome, sign up",
                "Shaders here. A still image or short video is a fine stand-in.",
              ],
              ["Meter (thin progress line)", "Documents, Connected apps", "Two plain views, one inside the other"],
              ["Month grid", "Plans", "A plain 7-column grid of buttons"],
              ["Map with pins", "Places", "A drawn picture here. Use a real map view or keep the picture."],
              ["Spending bubbles", "Subscriptions", "Round views placed by hand"],
              ["Recency ring", "Avatars", "One SVG circle with a dashed stroke"],
              ["Face ID and permission prompts", "Setup, Unlock", "The system's own sheets. Do not draw them."],
            ]}
          />
          <Note>
            The full list of which HeroUI components are allowed, and their Native names, is in docs/native-rulebook.md.
          </Note>
        </Part>

        <Part id="motion" lede="Quick and quiet. Nothing bounces." title="Motion">
          <Table
            head={["What", "Value"]}
            rows={[
              ["Easing for everything", "cubic-bezier(0.16, 1, 0.3, 1): fast start, soft landing"],
              ["Press", "180 ms. The button moves down 1 pt, shrinks to 98.5% and dims to 94%."],
              ["Going to the next screen", "The system's standard push. No custom transition."],
              ["Looping motion", "Only the globe and the silk backgrounds move by themselves, slowly"],
              ["Reduce Motion turned on", "Stop all looping motion and show a still frame. Keep fades."],
            ]}
          />
        </Part>

        <Part
          id="access"
          lede="What every built screen has to meet. The designs were made to these rules, and the app needs to keep them."
          title="Accessibility"
        >
          <div className="ds-checks">
            {ACCESS.map((a) => (
              <div key={a.title}>
                <Check aria-hidden="true" className="size-4" />
                <p>
                  <b>{a.title}</b>
                  {a.body}
                </p>
              </div>
            ))}
          </div>
        </Part>
      </main>
    </div>
  );
}

const GLASS_CSS = `background: linear-gradient(180deg, rgb(255 255 255 / 0.085), rgb(255 255 255 / 0.03));
border-radius: 30px;
box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.14),   /* bright top edge */
            inset 0 0 0 1px rgb(255 255 255 / 0.08), /* hairline */
            0 24px 48px -28px rgb(0 0 0 / 0.9);      /* plain dark shadow */
backdrop-filter: blur(24px) saturate(160%);`;

const BUTTON_CSS = `background: radial-gradient(120% 170% at 50% 125%, #6aa6ff 0%, #2d66ff 36%, #1436c4 68%, #0a1f86 100%);
box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.5),
            inset 0 0 0 1px rgb(170 205 255 / 0.45),
            inset 0 -14px 22px -8px rgb(150 200 255 / 0.75),
            0 10px 20px -12px rgb(30 90 255 / 0.55);`;

const SKY_CSS = `background: radial-gradient(120% 46% at 50% 0%, rgb(44 104 255 / 0.42) 0%, rgb(30 70 220 / 0.16) 45%, transparent 78%), #000;`;

const TYPE: { role: string; spec: string; where: string; sample: string; style: CSSProperties }[] = [
  {
    role: "Screen title, sign up",
    spec: "700 · 32 / 35 · -4%",
    where: "Sign up, log in, setup",
    sample: "Pick a username",
    style: { fontSize: 32, fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.04em" },
  },
  {
    role: "Screen title, app",
    spec: "700 · 30 / 32 · -4%",
    where: "Home, Memory and inside",
    sample: "What Slick did",
    style: { fontSize: 30, fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.04em" },
  },
  {
    role: "Section title",
    spec: "600 · 17 · -2%",
    where: "Above each group on a screen",
    sample: "Needs you",
    style: { fontSize: 17, fontWeight: 600, letterSpacing: "-0.02em" },
  },
  {
    role: "Lead text",
    spec: "400 · 16 / 23",
    where: "Under a sign-up title",
    sample: "It is what I will call you, and what people see when you share with them.",
    style: { fontSize: 16, lineHeight: 1.45, color: "rgb(255 255 255 / 0.76)" },
  },
  {
    role: "Row name",
    spec: "600 · 15 · -1.5%",
    where: "First line of a list row",
    sample: "Con Edison",
    style: { fontSize: 15, fontWeight: 600, letterSpacing: "-0.015em" },
  },
  {
    role: "Body",
    spec: "400 · 15 / 21 · -1.1%",
    where: "Default text",
    sample: "Your lease ends February 28. Tell Raj by December 29.",
    style: { fontSize: 15, lineHeight: 1.4 },
  },
  {
    role: "Second line",
    spec: "400 · 13 to 14 · ink-2",
    where: "Under a row name, under a title",
    sample: "$86.40 is due Monday",
    style: { fontSize: 13, color: "var(--ink-2)" },
  },
  {
    role: "Button",
    spec: "600 · 15 (16 at sign up)",
    where: "All buttons",
    sample: "Continue",
    style: { fontSize: 15, fontWeight: 600, letterSpacing: "-0.01em" },
  },
  {
    role: "Field label and pill",
    spec: "600 · 13 to 13.5",
    where: "Labels, filter pills, links",
    sample: "Username",
    style: { fontSize: 13, fontWeight: 600, color: "var(--ink-2)" },
  },
  {
    role: "Tag",
    spec: "600 · 11 to 11.5",
    where: "Small tags only",
    sample: "You owe",
    style: { fontSize: 11, fontWeight: 600, letterSpacing: 0 },
  },
];

const SHAPES = [
  { name: "Card", value: "30", use: "Glass cards and tiles", r: 30, w: 96, h: 72 },
  { name: "Text field", value: "18", use: "Sign-up fields only", r: 18, w: 96, h: 56 },
  { name: "Pill", value: "Full", use: "Buttons, pills, tags, search, bars", r: 999, w: 96, h: 44 },
  { name: "Circle", value: "Full", use: "Avatars, icon buttons, marks", r: 999, w: 56, h: 56 },
];

const TONES: { tone: Tone; use: string; on: string }[] = [
  { tone: "brand", use: "On dark surfaces", on: "dark" },
  { tone: "tint", use: "The open tab", on: "dark" },
  { tone: "dim", use: "Tabs that are not open", on: "dark" },
  { tone: "mono", use: "On blue: Slick button, main button", on: "blue" },
  { tone: "ink", use: "On white surfaces", on: "white" },
];

const ACCESS = [
  {
    title: "Tap areas are at least 44 × 44 pt.",
    body: " A small icon still gets a 44 pt pressable area around it.",
  },
  {
    title: "Text contrast.",
    body: " Main text and second-line text pass 4.5 to 1 on black. The quietest text (ink-3) is only for large or non-essential notes.",
  },
  {
    title: "Colour is never the only signal.",
    body: " Amber, green and red always come with words, such as “Due Monday” or “You owe”.",
  },
  {
    title: "Every icon-only button has a spoken name.",
    body: " The names are already in the code as aria-label (Back, Ask or tell Slick, each tab). Carry them over as accessibilityLabel.",
  },
  {
    title: "Decorative pictures are hidden from screen readers.",
    body: " Backgrounds, the globe, glows and logos beside a name are skipped.",
  },
  {
    title: "State is announced.",
    body: " The open tab, a chosen filter pill and a switch each say whether they are selected, not just show it.",
  },
  {
    title: "Text can grow.",
    body: " Support the phone's larger text setting. Rows grow taller and long names wrap or shorten with “…”; nothing is clipped.",
  },
  { title: "Reduce Motion is respected.", body: " Looping motion stops and a still frame is shown." },
  {
    title: "Nothing depends on hover or on a long press alone.",
    body: " Every action has a visible button.",
  },
  {
    title: "Forms.",
    body: " Each field has a visible label and the right keyboard (numbers for the code, no capitals for a username). Errors are written in words next to the field.",
  },
];

function Part({ id, title, lede, children }: { id: string; title: string; lede: string; children: ReactNode }) {
  return (
    <section className="ds-part" id={id}>
      <h2>{title}</h2>
      <p className="ds-lede">{lede}</p>
      {children}
    </section>
  );
}

function Rule({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <div className="ds-rule">
      <i>{n}</i>
      <b>{title}</b>
      <p>{children}</p>
    </div>
  );
}

function Fact({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt>{k}</dt>
      <dd>{v}</dd>
    </div>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="ds-group">
      <h3>{title}</h3>
      <div className="ds-swatches">{children}</div>
    </div>
  );
}

/** Contrast of a colour (laid over black at the given strength) against black. */
function contrast(hex: string, alpha: number) {
  const lin = (c: number) => {
    const v = (c * alpha) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  const n = Number.parseInt(hex.slice(1), 16);
  const l = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return (l + 0.05) / 0.05;
}

function Swatch({
  name,
  value,
  alpha = 1,
  use,
  plain = false,
}: {
  name: string;
  value: string;
  alpha?: number;
  use: string;
  plain?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const shown = alpha === 1 ? value : `white ${Math.round(alpha * 100)}%`;
  const css = alpha === 1 ? value : `rgb(255 255 255 / ${alpha})`;
  const ratio = contrast(value, alpha);

  return (
    <button
      className="ds-swatch"
      title="Copy the value"
      type="button"
      onClick={() => {
        void navigator.clipboard?.writeText(css);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1200);
      }}
    >
      <i style={{ background: css }}>{plain || ratio < 1.6 ? null : <em className="tabular">{ratio.toFixed(1)}</em>}</i>
      <span className="ds-swatch__top">
        <b>{name}</b>
        {copied ? <Check aria-hidden="true" className="size-3.5" /> : <Copy aria-hidden="true" className="size-3.5" />}
      </span>
      <code>{copied ? "Copied" : shown}</code>
      <span>{use}</span>
    </button>
  );
}

function Note({ children }: { children: ReactNode }) {
  return <p className="ds-note">{children}</p>;
}

function Code({ title, children }: { title: string; children: string }) {
  return (
    <figure className="ds-code">
      <figcaption>{title}</figcaption>
      <pre>{children}</pre>
    </figure>
  );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="ds-table">
      <table>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              {head.map((h, i) => (
                <td key={h}>{r[i]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A piece of real app screen to show a component on: black, Manrope, with the screen's soft blue light. */
function Stage({
  theme = "app",
  wide = false,
  children,
}: {
  theme?: "app" | "onb";
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`ds-stage sm ${theme === "onb" ? "onb" : "home-a brief mem"}`} data-wide={wide || undefined}>
      {children}
    </div>
  );
}

function Comp({
  name,
  native,
  custom = false,
  changed,
  spec,
  children,
}: {
  name: string;
  native: string;
  /** True when HeroUI has no such component and it is built by hand. */
  custom?: boolean;
  changed: string;
  spec: string;
  children: ReactNode;
}) {
  return (
    <article className="ds-comp">
      <div className="ds-comp__text">
        <h3>{name}</h3>
        <span className="ds-native" data-custom={custom || undefined}>
          {custom ? "Not in HeroUI" : "HeroUI Native"} · {native}
        </span>
        <p>{changed}</p>
        <code>{spec}</code>
      </div>
      {children}
    </article>
  );
}

function TwoWay() {
  const [at, setAt] = useState(0);
  return (
    <div aria-label="Money" className="sm-switch m-tabs" data-at={at} role="group">
      <span aria-hidden="true" className="sm-switch__thumb" />
      <Press aria-pressed={at === 0} className="sm-switch__opt" onPress={() => setAt(0)}>
        Subscriptions
      </Press>
      <Press aria-pressed={at === 1} className="sm-switch__opt" onPress={() => setAt(1)}>
        Bills
      </Press>
    </div>
  );
}

function Filters() {
  const [value, setValue] = useState<"all" | "week" | "undone">("all");
  return (
    <Pick
      label="Show"
      options={[
        { id: "all", label: "All", count: 142 },
        { id: "week", label: "This week", count: 31 },
        { id: "undone", label: "Undone" },
      ]}
      value={value}
      onChange={setValue}
    />
  );
}
