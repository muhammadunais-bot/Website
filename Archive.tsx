
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <header className="text-center mb-16">
        <h1 className="text-4xl font-bold serif-title text-stone-900 mb-4">About HumanitiesRead</h1>
        <div className="h-1 w-24 bg-stone-900 mx-auto"></div>
      </header>

      <article className="prose prose-stone lg:prose-lg max-w-none">
        <div className="mb-8 italic text-stone-500 text-sm">Editor’s Note</div>
        <h2 className="text-2xl font-bold serif-title text-stone-900 mb-6 border-b border-stone-100 pb-2">By ADMIN</h2>
        
        <div className="serif-body space-y-6 text-xl text-stone-800 leading-relaxed">
          <p>
            HumanitiesRead was created as a space for thoughtful engagement with literature and linguistics. It is especially for students and emerging scholars who want to move beyond surface-level reading and writing. The aim of this platform is to encourage careful analysis, clarity of thought, and genuine intellectual curiosity within the humanities.
          </p>
          
          <p>
            Much academic writing remains limited to classrooms and assessments. HumanitiesRead hopes to create an open yet academically responsible space where ideas can be shared, questioned, and refined. The focus here lies at the intersection of text, language, and meaning. It ranges from literary interpretation and stylistic analysis to linguistics, discourse, and language in society.
          </p>
          
          <p>
            As the platform develops, the intention is not only to publish essays. The goal is also to build a small community of readers and writers. These individuals value thoughtful engagement and responsible scholarship.
          </p>
          
          <p>
            Readers are invited to explore the work published here. Contributors are encouraged to write critically. They should revise carefully. Contributors are also urged to take part in an ongoing academic conversation.
          </p>

          <div className="pt-8 border-t border-stone-100">
            <p className="font-bold serif-title">— Founder & Chief Editor, HumanitiesRead</p>
          </div>
        </div>
      </article>

      <div className="mt-16 p-6 bg-stone-50 border border-stone-200 text-sm text-stone-500">
        <p className="mb-2 uppercase tracking-widest font-bold text-[10px]">Advertisements</p>
        <p>Occasionally, some of your visitors may see an advertisement here, as well as a Privacy & Cookies banner at the bottom of the page. You can hide ads completely by upgrading to one of our paid plans.</p>
        <div className="mt-4 flex space-x-4">
          <button className="text-stone-900 font-bold hover:underline">Upgrade now</button>
          <button className="hover:text-stone-900">Dismiss message</button>
        </div>
      </div>
    </div>
  );
};

export default About;
