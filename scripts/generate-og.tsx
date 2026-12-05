import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

const publicFile = (path: string) => readFile(join(process.cwd(), "public", path));

const [regular, semibold, background] = await Promise.all([
  publicFile("fonts/FunnelDisplay-Regular.woff"),
  publicFile("fonts/FunnelDisplay-Semibold.woff"),
  publicFile("og-bg-wide.png"),
]);

const backgroundSrc = `data:image/png;base64,${background.toString("base64")}`;

const styles = {
  background: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "1340px",
    height: "775px",
    objectFit: "cover",
    objectPosition: "top center",
  },
  outer: {
    position: "relative",
    display: "flex",
    width: "100%",
    height: "100%",
    overflow: "hidden",
    backgroundColor: "#8f9bef",
    fontFamily: "Funnel Display",
  },
  content: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    width: "100%",
    height: "100%",
    padding: "72px 80px 72px 56px",
  },
  top: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: "48px",
    width: "100%",
  },
  identity: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    maxWidth: "100%",
  },
  spacer: {
    display: "flex",
    height: "52px",
  },
  title: {
    marginTop: "34px",
    color: "#0a0a0a",
    fontSize: "84px",
    fontWeight: 600,
    lineHeight: 1.05,
    letterSpacing: "-0.035em",
  },
  role: {
    marginTop: "22px",
    color: "#525252",
    fontSize: "34px",
    fontWeight: 400,
    lineHeight: 1.3,
  },
  bottom: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    width: "100%",
  },
  bio: {
    color: "#525252",
    fontSize: "28px",
    fontWeight: 400,
    lineHeight: 1.45,
    maxWidth: "880px",
  },
  metaSpacer: {
    display: "flex",
    height: "56px",
  },
} as const;

const image = new ImageResponse(
  <div style={styles.outer}>
    <img src={backgroundSrc} alt="" style={{ ...styles.background, position: "absolute" }} />
    <div style={styles.content}>
      <div style={styles.top}>
        <div style={styles.identity}>
          <div style={styles.spacer} />
          <div style={styles.title}>Abdullah Mukri</div>
          <div style={styles.role}>Full Stack AI Engineer</div>
        </div>
      </div>
      <div style={styles.bottom}>
        <div style={styles.bio}>
          Previously Founding Engineer at Sylow AI. I build products used by thousands of
          developers.
        </div>
        <div style={styles.metaSpacer} />
      </div>
    </div>
  </div>,
  {
    width: 1200,
    height: 630,
    fonts: [
      { name: "Funnel Display", data: regular, weight: 400, style: "normal" },
      { name: "Funnel Display", data: semibold, weight: 600, style: "normal" },
    ],
  }
);

await writeFile("public/og-image.png", Buffer.from(await image.arrayBuffer()));
console.log("Generated public/og-image.png (1200x630)");
