import { Metadata } from "next";

export function generateMetadata({params}: {params:{name: string}}): Metadata {
  const title = `Discover ${params.name} - NutrikPark`
  const description = `Learn all about the nutitional values of ${params.name} on Nutritech. Eplore now!`
  return {
    title,
    description
  }
};

export default function FoodLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
   <>
    {children}
   </>
  );
}
