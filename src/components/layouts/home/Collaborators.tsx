interface Collaborator {
  name: string;
  href: string;
}

const collaborators: Collaborator[] = [
  { name: 'Blackpaw Innovations', href: 'https://www.blackpawinnovations.com/' },
  { name: 'Appify', href: 'https://appify.co.ke/' },
  { name: 'Makewave', href: 'https://www.makewave.online/' },
];

const Collaborators = () => {
  return (
    <section className="bg-[#0E0A08] border-t border-[#2D2018]">
      <div className="max-w-[1100px] mx-auto px-6 md:px-8 py-9 flex items-center justify-center gap-x-8 gap-y-3.5 flex-wrap">
        <span className="font-mono text-[10.5px] tracking-[2.5px] uppercase text-[#5C4A3C]">
          Working alongside
        </span>
        {collaborators.map((c, i) => (
          <div key={c.name} className="flex items-center gap-x-8">
            <a
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[15px] font-semibold text-[#A08070] hover:text-[#F5EDE8] transition-colors"
            >
              {c.name}
            </a>
            {i < collaborators.length - 1 && <span className="text-[#3D2E22]">·</span>}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Collaborators;
