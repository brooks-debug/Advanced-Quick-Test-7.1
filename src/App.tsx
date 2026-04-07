import React, { useState } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Advanced Plus';
const TEST_UNIT = '7';

const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwcWwsVVKGA8m8yRP8HKfVFTjMRwl65Q0864wD0ViGKmxosQUT0iyPHMTnsbQO_hohg/exec';

// ==========================================

interface IconProps { className?: string; }
const IconBookOpen = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;

const IconCheckCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;

const IconXCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>;

const IconRotateCcw = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

interface Question { id: string; text: string[]; options: string[]; correct: number; explanation: string; }
interface Section { id: string; title: string; instructions: string; questions: Question[]; }

const testData: { sections: Section[] } = {
  sections: [
    {
      id: 'grammar',
      title: 'GRAMMAR',
      instructions: 'Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'g1', text: ['1. I was wondering if you ________ any ideas about how to approach this new project.'], options: ['were having', 'had', 'have'], correct: 1, explanation: '"I was wondering if you had" is a highly polite, tentative way of asking a question. Shifting the tense back to the past simple makes it less direct and more polite.' },
        { id: 'g2', text: ['2. My teenage son eats as if ________ never been fed before!'], options: ['he had', 'he has', 'he was'], correct: 0, explanation: 'After "as if" or "as though", we use the past perfect ("he had") to refer to an unreal or hypothetical situation in the past.' },
        { id: 'g3', text: ['3. It’s a brilliant book. I really recommend you ________'], options: ['to read it', 'reading it', 'read it'], correct: 2, explanation: 'After verbs of recommending or suggesting, we use a "that" clause (often with "that" omitted) and the base form of the verb (the subjunctive): "recommend (that) you read it".' },
        { id: 'g4', text: ['4. It ________ prisoners who receive good rehabilitation are less likely to reoffend.'], options: ['is knowing', 'has been known that', 'is known that'], correct: 2, explanation: '"It is known that..." is a standard impersonal passive reporting structure used to express a general fact or widely held belief.' },
        { id: 'g5', text: ['5. They say they are tourists and they ________ themselves out of their apartment.'], options: ['were locking', 'have locked', 'lock'], correct: 1, explanation: 'The present perfect ("have locked") is used to describe a recent past action that has a direct, continuing result in the present (they are currently locked out).' },
        { id: 'g6', text: ['6. This memo was just ________ by the boss.'], options: ['handed to me', 'handed me', 'been handed to me'], correct: 0, explanation: 'In passive voice with verbs that take two objects, if the direct object ("This memo") becomes the subject, the indirect object ("me") requires a preposition ("to").' },
        { id: 'g7', text: ['7. While he is in high security prison he ________ his first escape.'], options: ['attempts', 'was attempting', 'attempted'], correct: 2, explanation: 'The past simple ("attempted") is used to describe a specific, completed action in the past, even if the surrounding context describes his current state.' },
        { id: 'g8', text: ['8. The prisoner is hoping ________ released after her retrial next month.'], options: ['to have been', 'being', 'to be'], correct: 2, explanation: 'The verb "hope" is followed by a to-infinitive. Because the action is being done *to* the prisoner, the passive infinitive ("to be released") is required.' },
        { id: 'g9', text: ['9. It is vital that all parties ________ aware of the new legislation.'], options: ['be', 'are being', 'have been'], correct: 0, explanation: 'Adjectives expressing importance or necessity (vital, crucial, essential) are followed by a "that" clause using the subjunctive mood (the base form of the verb, "be").' },
        { id: 'g10', text: ['10. The man was given a shorter sentence because he ________ remorseful.'], options: ['was considering being', 'was considered to be', 'had been considered'], correct: 1, explanation: 'The passive reporting structure "was considered to be" correctly links the subject to the adjective describing his state ("remorseful").' },
        { id: 'g11', text: ['11. I’d rather you ________ look at your mobile phone during the meeting.'], options: ['not', 'don’t', 'didn’t'], correct: 2, explanation: 'When "would rather" is followed by a different subject ("you"), we use the past simple ("didn\'t") to express a preference about present or future behavior.' },
        { id: 'g12', text: ['12. Children must ________ under strict supervision in the area due to proximity to dangerous waters.'], options: ['be being', 'be kept', 'have been'], correct: 1, explanation: 'The modal "must" followed by the passive infinitive "be kept" correctly expresses a strong present/future obligation done *to* the children.' },
        { id: 'g13', text: ['13. All conference attendees are ________ in at the desk and collect their ID badge.'], options: ['requested signing', 'requested to sign', 'requesting to sign'], correct: 1, explanation: 'The passive structure "are requested" must be followed by a to-infinitive ("to sign") to instruct someone to do something.' },
        { id: 'g14', text: ['14. The suspect has asked that Ms Stokes ________ her at the trial.'], options: ['represent', 'to represent', 'is representing'], correct: 0, explanation: 'After verbs of asking, demanding, or insisting, we use the subjunctive mood in the "that" clause, which is the base form of the verb ("represent", not "represents").' },
        { id: 'g15', text: ['15. Hello, this package needs ________ thanks.'], options: ['to be signed for', 'signed for', 'to have been signed for'], correct: 0, explanation: 'The verb "needs" followed by a passive infinitive ("to be signed for") indicates an action that must be done to the subject ("this package").' },
        { id: 'g16', text: ['16. At the start of the film, the young man sits in the car and ________ his uncles go into a local store and commit an armed robbery.'], options: ['witnesses', 'had witnessed', 'was witnessing'], correct: 0, explanation: 'When summarizing or describing the plot of a film or book, we use the "narrative present" tense consistently ("sits" and "witnesses").' },
        { id: 'g17', text: ['17. Do you have any idea how this handle ________?'], options: ['got broken', 'has been broken', 'was getting broken'], correct: 0, explanation: 'The "get" passive ("got broken") is often used in informal English to describe an accidental, sudden, or negative event that happened in the past.' },
        { id: 'g18', text: ['18. It’s high time political parties ________ the environment in their policies.'], options: ['prioritize', 'were prioritizing', 'prioritized'], correct: 2, explanation: 'The phrase "It\'s high time" is followed by a past simple verb ("prioritized") to indicate that something should have been done already and needs to happen now.' },
        { id: 'g19', text: ['19. The election results are ________ announced in the early hours of the morning.'], options: ['expected', 'expected to be', 'expecting to be'], correct: 1, explanation: 'The passive reporting structure "are expected" must be followed by a to-infinitive. Because the results are the object receiving the action, the passive infinitive "to be announced" is used.' },
        { id: 'g20', text: ['20. Sian ________ me the other day that the university is getting a new sports centre.'], options: ['had told', 'tells', 'was telling'], correct: 2, explanation: 'The past continuous ("was telling") is often used informally to report recent news or a conversation, making the report sound less finished and more immediate.' }
      ]
    },
    {
      id: 'vocabulary',
      title: 'VOCABULARY',
      instructions: 'a Tick (✓) A, B, or C to complete the sentences.\nb Tick (✓), A, B, or C to show the connotation of the bold word.',
      questions: [
        { id: 'v1', text: ['1. After being released, the innocent man’s lawyers were successful in getting him ________ due to wrongful conviction.'], options: ['an electronic tag', 'a parole', 'a pardon'], correct: 2, explanation: 'A "pardon" is an official decision not to punish someone for a crime, or to forgive a wrongful conviction.' },
        { id: 'v2', text: ['2. We haven’t had a night out for ages – let’s get dressed up and ________'], options: ['hyped up', 'hit the town', 'bounce off the ceiling'], correct: 1, explanation: '"Hit the town" is an idiom meaning to go out and enjoy the entertainment in a city or town.' },
        { id: 'v3', text: ['3. A previous ________ on your criminal record can seriously affect your job prospects.'], options: ['fine', 'appeal', 'conviction'], correct: 2, explanation: 'A "conviction" is a formal declaration by the verdict of a jury or the decision of a judge in a court of law that someone is guilty of a criminal offence.' },
        { id: 'v4', text: ['4. We’re still trying to ________ but I think we’ll manage to work out what happened.'], options: ['apprehend the baddie', 'reintegrate', 'piece together the clues'], correct: 2, explanation: '"Piece together the clues" means to carefully assemble pieces of information to understand a situation or solve a mystery.' },
        { id: 'v5', text: ['5. ________ is an important part of the prison system which helps enable prisoners to re-enter society on a positive path.'], options: ['Surveillance', 'Rehabilitation', 'Compensation'], correct: 1, explanation: '"Rehabilitation" refers to the process of restoring someone to a normal, productive life, often through training and therapy.' },
        { id: 'v6', text: ['6. What did you give the kids to eat? They’re ________ with excitement!'], options: ['bouncing off the ceiling', 'far and wide', 'out and about'], correct: 0, explanation: '"Bouncing off the ceiling" (or walls) is an idiom describing someone, often children, who are excessively energetic or excited.' },
        { id: 'v7', text: ['7. The murderer was sentenced to death by lethal ________.'], options: ['chair', 'hanging', 'injection'], correct: 2, explanation: '"Lethal injection" is a specific method of capital punishment using deadly chemicals.' },
        { id: 'v8', text: ['8. It’s OK that you can’t do the bungee jump with me. I don’t mind ________ it alone!'], options: ['jumping', 'going', 'bouncing'], correct: 1, explanation: '"Going it alone" is an idiom meaning to do something without help or companionship.' },
        { id: 'v9', text: ['9. You have to get on with your fellow ________ when you’re locked up in a cell with them!'], options: ['prison officers', 'killers', 'inmates'], correct: 2, explanation: '"Inmates" are the people confined to an institution such as a prison or hospital.' },
        { id: 'v10', text: ['10. The punishment is too harsh for a first offence. I demand ________.'], options: ['a retrial', 'compensation', 'mitigating circumstances'], correct: 0, explanation: 'If a punishment or verdict is viewed as deeply flawed or unfair, lawyers may demand a "retrial" (a new trial).' },
        { id: 'v11', text: ['11. When I told them I wanted to leave the club they were most put ________.'], options: ['up', 'of', 'out'], correct: 2, explanation: '"Put out" is an idiom meaning to be upset, offended, or annoyed.' },
        { id: 'v12', text: ['12. In the UK, being given a life ________ doesn’t usually mean being in prison for life.'], options: ['punishment', 'sentence', 'conviction'], correct: 1, explanation: 'A "life sentence" is the specific legal term for the punishment of being sent to prison for life (though parole is often possible).' },
        { id: 'v13', text: ['13. The death penalty should be ________ – what if you executed an innocent person?'], options: ['abolished', 'appealed', 'quashed'], correct: 0, explanation: '"Abolished" means formally put an end to a system, practice, or institution.' },
        { id: 'v14', text: ['14. Judges don’t tend to be too harsh for minor ________.'], options: ['deterrents', 'defendants', 'misdemeanours'], correct: 2, explanation: 'A "misdemeanour" is a minor wrongdoing or a nonindictable offence, regarded in the US (and sometimes UK usage) as less serious than a felony.' },
        { id: 'v15', text: ['15. I have to be <b>thrifty</b> because I don’t earn a particularly good salary.'], options: ['positive', 'negative', 'neutral'], correct: 0, explanation: '"Thrifty" has a positive connotation, implying being careful and wise with money, as opposed to the negative "stingy".' },
        { id: 'v16', text: ['16. Anita mighty be young but that’s no excuse for her <b>childish</b> behaviour!'], options: ['positive', 'negative', 'neutral'], correct: 1, explanation: '"Childish" has a negative connotation, implying immaturity or silliness, as opposed to the positive "childlike".' },
        { id: 'v17', text: ['17. I’m sure Ian will succeed – he’s so <b>determined</b> to achieve his goals.'], options: ['positive', 'negative', 'neutral'], correct: 0, explanation: '"Determined" has a strong positive connotation of having a firm purpose, whereas "stubborn" would be the negative equivalent.' },
        { id: 'v18', text: ['18. Could we go somewhere <b>affordable</b> for dinner? I’m a bit short of cash.'], options: ['positive', 'negative', 'neutral'], correct: 0, explanation: '"Affordable" has a positive connotation of being reasonably priced, unlike "cheap" which can sometimes imply low quality.' },
        { id: 'v19', text: ['19. Don’t be so <b>stubborn</b>. Why don’t you listen to someone else for a change?'], options: ['positive', 'negative', 'neutral'], correct: 1, explanation: '"Stubborn" has a negative connotation of being unreasonably unyielding or refusing to change one\'s mind.' },
        { id: 'v20', text: ['20. I wouldn’t trust that guy an inch. He’s so <b>smarmy</b>!'], options: ['positive', 'negative', 'neutral'], correct: 1, explanation: '"Smarmy" is highly negative, describing someone who is insincerely flattering or excessively agreeable to get what they want.' }
      ]
    },
    {
      id: 'pronunciation',
      title: 'PRONUNCIATION',
      instructions: 'a Which word has a different sound? Tick (✓) A, B, or C.\nb Which is the correctly stressed syllable? Tick (✓) A, B, or C.',
      questions: [
        { id: 'p1', text: ['1. Which word has a different sound?'], options: ['l<b>o</b>cked up', 'pard<b>o</b>n', 'c<b>o</b>nvicted'], correct: 0, explanation: 'The "o" in "locked up" makes the short /ɒ/ vowel sound. The "o" in both "pardon" and "convicted" reduces to the unstressed schwa /ə/ sound.' },
        { id: 'p2', text: ['2. Which word has a different sound?'], options: ['c<b>a</b>pital', '<b>a</b>pprehend', 'm<b>i</b>nor'], correct: 2, explanation: 'The "i" in "minor" makes the /aɪ/ (eye) diphthong. The "a" in "capital" and "apprehend" makes the short /æ/ vowel sound.' },
        { id: 'p3', text: ['3. Which word has a different sound?'], options: ['l<b>oo</b>se', 'cl<b>ue</b>s', 'p<b>u</b>t out'], correct: 2, explanation: 'The "u" in "put out" makes the short /ʊ/ sound. "Loose" and "clues" both share the long /uː/ sound.' },
        { id: 'p4', text: ['4. Which word has a different sound?'], options: ['ch<b>ea</b>p', 's<b>e</b>rial', 'l<b>ea</b>thal'], correct: 1, explanation: 'The "e" in "serial" makes an /ɪə/ (ear) diphthong. "Cheap" and "lethal" both share the long /iː/ vowel sound.' },
        { id: 'p5', text: ['5. Which word has a different sound?'], options: ['fount<b>ai</b>n', 'maint<b>ai</b>n', 'surv<b>ei</b>llance'], correct: 0, explanation: 'The "ai" in the unstressed syllable of "fountain" makes a short /ɪ/ or /ə/ sound. The "ai" in "maintain" and the "ei" in "surveillance" make the /eɪ/ (ay) diphthong.' },
        { id: 'p6', text: ['6. Which is the correctly stressed syllable?'], options: ['<b>AS</b>|ser|tive', 'as|<b>SER</b>|tive', 'as|ser|<b>TIVE</b>'], correct: 1, explanation: 'The word "assertive" is stressed on the second syllable (as-SER-tive).' },
        { id: 'p7', text: ['7. Which is the correctly stressed syllable?'], options: ['<b>E</b>|lec|tron|ic', 'e|<b>LEC</b>|tron|ic', 'e|lec|<b>TRON</b>|ic'], correct: 2, explanation: 'The word "electronic" is stressed on the third syllable (e-lec-TRON-ic).' },
        { id: 'p8', text: ['8. Which is the correctly stressed syllable?'], options: ['<b>DI</b>|min|ished', 'di|<b>MIN</b>|ished', 'di|min|<b>ISHED</b>'], correct: 1, explanation: 'The word "diminished" is stressed on the second syllable (di-MIN-ished).' },
        { id: 'p9', text: ['9. Which is the correctly stressed syllable?'], options: ['<b>CON</b>|no|ta|tion', 'con|<b>NO</b>|ta|tion', 'con|no|<b>TA</b>|tion'], correct: 2, explanation: 'The word "connotation" is stressed on the third syllable (con-no-TA-tion).' },
        { id: 'p10', text: ['10. Which is the correctly stressed syllable?'], options: ['<b>IN</b>|no|cence', 'in|<b>NO</b>|cence', 'in|no|<b>CENCE</b>'], correct: 0, explanation: 'The word "innocence" is stressed on the first syllable (IN-no-cence).' }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const totalQuestions = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) { setView('test'); window.scrollTo(0, 0); }
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s => s.questions.forEach(q => { if (answers[q.id] === q.correct) score++; }));
    return score;
  };

  const handleFinishTest = async () => {
    const scoreVal = calculateScore();
    const detailsArray = testData.sections.flatMap(section =>
      section.questions.map(q => {
        const studentAns = answers[q.id];
        const choice = studentAns !== undefined ? ['A','B','C'][studentAns] : 'Blank';
        return studentAns === q.correct ? '✓' : `X(${choice})`;
      })
    );

    if (GOOGLE_WEBHOOK_URL) {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(scoreVal));
      formData.append('total', String(totalQuestions));
      formData.append('percentage', ((scoreVal / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray));

      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) { setSubmitStatus('error'); }
      setIsSubmitting(false);
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50 p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light lowercase">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && <div className="bg-indigo-800/50 py-2 px-4 rounded-full text-sm self-center">Progress: {Object.keys(answers).length} / {totalQuestions}</div>}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12 text-left">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight text-slate-800">QUICK TEST UNIT {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Student Name</label>
                <input placeholder="Enter name" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" required onChange={e => setStudent({...student, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Class / Group</label>
                <input placeholder="e.g. Sonaca 3" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" onChange={e => setStudent({...student, class: e.target.value})} />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg uppercase tracking-widest transition-all">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6 animate-in fade-in duration-700">
            {testData.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b p-6 text-center border-slate-100">
                  <h3 className="text-xl font-bold text-indigo-950 uppercase tracking-widest">{section.title}</h3>
                  <p className="text-sm text-slate-400 italic mt-1 font-medium whitespace-pre-line">{section.instructions}</p>
                </div>
                <div className="divide-y divide-slate-50">
                  {section.questions.map((q) => (
                    <div key={q.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                      <div className="font-medium text-slate-800 mb-4 text-left text-lg leading-relaxed [&_b]:font-black [&_b]:text-indigo-600">
                        {q.text.map((line, idx) => (
                          <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                        ))}
                      </div>
                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label key={optIndex} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 font-bold shadow-sm' : 'border-slate-100 hover:bg-slate-50'}`}>
                            <input type="radio" checked={answers[q.id] === optIndex} onChange={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))} className="mr-4 w-5 h-5 accent-indigo-600 shadow-none border-0" />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">{['A','B','C'][optIndex]}.</span>
                            <span className="text-slate-700 text-left [&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: option }}></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-6 rounded-2xl shadow-lg hover:bg-emerald-700 uppercase tracking-widest flex justify-center items-center gap-3 transition-all transform active:scale-95 shadow-emerald-200">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20 text-center">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tracking-tighter">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span></div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase border-b border-slate-100 pb-4 inline-block">{student.name}</p>
              {submitStatus === 'success' && <div className="mt-8 flex justify-center"><div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 border border-emerald-100 uppercase tracking-widest text-xs"><IconCheckCircle className="w-5 h-5" /> Saved to Gradebook</div></div>}
              <button onClick={() => window.location.reload()} className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline uppercase tracking-widest text-sm"><IconRotateCcw className="w-5 h-5" /> Restart Test</button>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200 text-left">
              <h3 className="text-2xl font-black text-slate-800 border-b border-slate-100 pb-4 mb-8 uppercase text-center sm:text-left tracking-tight">Test Review</h3>
              <div className="space-y-12">
                {testData.sections.map((section) => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-950 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">{section.title}</h4>
                    <div className="space-y-6">
                      {section.questions.map((q) => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;
                        return (
                          <div key={q.id} className={`p-6 rounded-2xl border-2 ${isCorrect ? 'border-emerald-100 bg-emerald-50/20' : 'border-red-100 bg-red-50/20'}`}>
                            <div className="font-medium text-slate-800 mb-4 text-left [&_b]:font-black [&_b]:text-indigo-600">
                              {q.text.map((line, idx) => (
                                <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                              ))}
                            </div>
                            <div className="space-y-2 mb-4">
                              {q.options.map((opt, i) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;
                                let style = 'border-slate-100 text-slate-400 opacity-60';
                                if (isThisCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-sm scale-[1.02]';
                                else if (isThisSelected) style = 'bg-red-50 border-red-500 text-red-950 font-bold';
                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${style}`}>
                                    <span>
                                      <span className="mr-2 font-bold uppercase text-slate-400">{['A','B','C'][i]}.</span>
                                      <span className="[&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: opt }}></span>
                                    </span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm text-sm text-slate-700">
                              <span className="font-black text-indigo-950 uppercase text-xs tracking-widest border-b border-indigo-100 pb-1 mb-2 inline-block">Explanation:</span>
                              <p className="mt-1 text-slate-600 text-left italic font-medium leading-relaxed">{q.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}