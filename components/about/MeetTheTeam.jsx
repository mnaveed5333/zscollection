const team = [
  { name: "Zain Shah", role: "Founder & CEO", img: "/about/team-1.jpg" },
  { name: "Sana Malik", role: "Head of Design", img: "/about/team-2.jpg" },
  { name: "Bilal Ahmed", role: "Operations Manager", img: "/about/team-3.jpg" },
];

export default function MeetTheTeam() {
  return (
    <section className="bg-light-bg pb-16">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <span className="text-[12px] font-semibold uppercase tracking-widest text-gold mb-2 block">
          Meet The Team
        </span>
        <h2 className="font-serif italic text-3xl sm:text-4xl text-dark-text mb-10">
          The People Behind ZS Collection
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 max-w-3xl mx-auto">
          {team.map((member) => (
            <div key={member.name} className="flex flex-col items-center">
              <img
                src={member.img}
                alt={member.name}
                className="w-32 h-32 rounded-full object-cover mb-4"
              />
              <h3 className="font-serif text-lg text-dark-text">{member.name}</h3>
              <span className="text-[13px] text-gold font-medium">{member.role}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}