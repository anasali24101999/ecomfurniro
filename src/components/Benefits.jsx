import { BadgeCheck, Headphones, PackageCheck, Trophy } from "lucide-react";
const benefits = [
  [Trophy, "High Quality", "crafted from top materials"],
  [BadgeCheck, "Warranty Protection", "Over 2 years"],
  [PackageCheck, "Free Shipping", "Order over 150 $"],
  [Headphones, "24 / 7 Support", "Dedicated support"],
];
export default function Benefits() {
  return (
    <section className="benefits">
      {benefits.map(([Icon, title, text]) => (
        <div key={title}>
          <Icon />
          <span>
            <strong>{title}</strong>
            <small>{text}</small>
          </span>
        </div>
      ))}
    </section>
  );
}
