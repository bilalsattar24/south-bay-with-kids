import { describe, expect, it, vi } from "vitest";
import { beehiivSubscribeHref, withUtmParams } from "@/lib/beehiiv-utm";
import { metaPixelBootstrap, metaPixelId, metaSignupParams } from "@/lib/meta-pixel";

const landing =
  "https://www.southbaywithkids.com/subscribe?utm_source=meta&utm_medium=paid&utm_campaign=wed&utm_content=ad01";

describe("Beehiiv UTM passthrough", () => {
  it("appends utm_content the loader leaves off the iframe without rewriting referrer", () => {
    const iframe = new URL("https://subscribe-forms.beehiiv.com/v3/forms/abc");
    iframe.searchParams.set("utm_source", "meta");
    iframe.searchParams.set("utm_medium", "paid");
    iframe.searchParams.set("utm_campaign", "wed");
    iframe.searchParams.set("referrer", encodeURIComponent(landing));
    const raw = iframe.href;

    const next = withUtmParams(raw, new URL(landing).search);

    expect(next.startsWith(`${raw}&utm_content=`)).toBe(true);
    expect(new URL(next).searchParams.get("utm_content")).toBe("ad01");
    expect(new URL(next).searchParams.get("referrer")).toBe(encodeURIComponent(landing));
    expect(next).not.toContain("fbclid");
  });

  it("leaves an iframe URL alone when every page UTM is already present", () => {
    const raw =
      "https://subscribe-forms.beehiiv.com/v3/forms/abc?utm_source=meta&utm_medium=paid&utm_campaign=wed&utm_content=ad01";
    expect(withUtmParams(raw, "?utm_source=meta&utm_medium=paid&utm_campaign=wed&utm_content=ad01")).toBe(
      raw,
    );
  });

  it("puts only UTM params on the Beehiiv subscribe fallback", () => {
    const href = beehiivSubscribeHref(
      "?utm_source=meta&utm_medium=paid&utm_campaign=wed&utm_content=ad02&fbclid=skip",
    );
    const url = new URL(href);
    expect(url.origin + url.pathname).toBe("https://south-bay-with-kids.beehiiv.com/subscribe");
    expect(url.searchParams.get("utm_source")).toBe("meta");
    expect(url.searchParams.get("utm_medium")).toBe("paid");
    expect(url.searchParams.get("utm_campaign")).toBe("wed");
    expect(url.searchParams.get("utm_content")).toBe("ad02");
    expect(url.searchParams.has("fbclid")).toBe(false);
  });
});

describe("Meta pixel", () => {
  it("accepts only a numeric pixel id", () => {
    expect(metaPixelId("")).toBeNull();
    expect(metaPixelId(undefined)).toBeNull();
    expect(metaPixelId("12345")).toBe("12345");
    expect(metaPixelId(" 123456789012345 ")).toBe("123456789012345");
    expect(metaPixelId("G-LPR1XVGCB9")).toBeNull();
    expect(metaPixelId("123;alert(1)")).toBeNull();
  });

  it("does not read a pixel id that is not a number from the environment", () => {
    vi.stubEnv("NEXT_PUBLIC_META_PIXEL_ID", "not-a-pixel");
    expect(metaPixelId()).toBeNull();
    vi.unstubAllEnvs();
  });

  it("boots PageView for the given id and names the newsletter signup", () => {
    const js = metaPixelBootstrap("1234567890");
    expect(js).toContain("fbq('init', '1234567890')");
    expect(js).toContain("fbq('track', 'PageView')");
    expect(js).toContain("if(!window.__sbwkMetaPixel)");
    expect(js).toContain("https://connect.facebook.net/en_US/fbevents.js");
    expect(js).not.toContain("undefined");
    expect(metaSignupParams("subscribe")).toEqual({
      content_name: "newsletter",
      form_location: "subscribe",
    });
  });
});
