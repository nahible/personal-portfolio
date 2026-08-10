import Link from 'next/link';
import { experiences, projects, skillGroups } from '@/components/data';

export const metadata = { title: 'Resume — Bianca Blevins' };

export default function ResumePage() {
  return (
    <main className="resume-page">
      <div className="resume-actions"><Link href="/">← Portfolio</Link><a href="/Bianca-Blevins-Resume.pdf" download>Download PDF</a></div>
      <header>
        <div><h1>BIANCA<br />BLEVINS</h1><p>Computer Science · Full-Stack Development · Artificial Intelligence · Cloud Computing</p></div>
        <address><a href="mailto:biancablevins37@gmail.com">biancablevins37@gmail.com</a><br /><a href="https://www.linkedin.com/in/bianca-blevins">linkedin.com/in/bianca-blevins</a><br />biancablevins.dev<br />Tallahassee, FL</address>
      </header>
      <section><h2>EDUCATION</h2><div className="resume-line"><strong>Florida State University</strong><span>Expected December 2027</span><p>Bachelor of Arts in Computer Science · GPA 3.8 / 4.0</p></div></section>
      <section><h2>EXPERIENCE</h2>{experiences.map((item) => <div className="resume-line" key={item.org}><strong>{item.org}</strong><span>{item.date}</span><em>{item.role}</em><p>{item.detail}</p></div>)}</section>
      <section><h2>SELECTED PROJECTS</h2>{projects.map((item) => <div className="resume-line" key={item.slug}><strong>{item.title}</strong><span>{item.stack.join(' · ')}</span><em>{item.category}</em><p>{item.description} <b>{item.result}</b></p></div>)}</section>
      <section><h2>TECHNICAL SKILLS</h2>{skillGroups.map(([label, skills]) => <div className="resume-skills" key={label}><strong>{label}</strong><p>{skills}</p></div>)}</section>
      <footer>BIANCA BLEVINS / RESUME / 2026</footer>
    </main>
  );
}
