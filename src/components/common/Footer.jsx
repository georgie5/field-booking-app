import { ArrowUp } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-12 px-4 relative mt-12 pt-8 flex flex-wrap justify-between items-center  ">
      <p className="text-sm text-muted-foreground"> &copy; {new Date().getFullYear()} GeorgeKotch & MoisesMartinez All rights reserved.</p>
      <a href="#hero" className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors">
        <ArrowUp size={20} />
      </a>
    </footer>
  );
};
