import Head from "next/head";
import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Features from "@/components/Features";
import ForSchools from "@/components/ForSchools";
import FAQ from "@/components/FAQ";
import Subscribe from "@/components/Subscribe";

export default function Home() {
  return (
    <>
      <Head>
        <title>Fady Khalife - Markr</title>
        <meta
          name="description"
          content="Markr gives K–12 educators AI-powered tools to create, assign, and automatically mark assessments so they can spend more time teaching and less time scoring."
        />
        <meta property="og:title" content="Fady Khalife - Markr" />
        <meta
          property="og:description"
          content="Markr gives K–12 educators AI-powered tools to create, assign, and automatically mark assessments so they can spend more time teaching and less time scoring."
        />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Fady Khalife - Markr" />
        <meta
          name="twitter:description"
          content="Markr gives K–12 educators AI-powered tools to create, assign, and automatically mark assessments so they can spend more time teaching and less time scoring."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Layout>
        <Hero />
        <About />
        <Features />
        <ForSchools />
        <FAQ />
        <Subscribe />
      </Layout>
    </>
  );
}
