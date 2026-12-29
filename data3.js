// Exams 9-12.
EX.push(String.raw`
@ 9|Machines that translate|טכנולוגיה והנדסה
#A From Rules to Patterns
In January 1954, a computer in New York translated some sixty Russian sentences into English. The demonstration, organized by Georgetown University and IBM, made headlines, and its organizers predicted that the problem would be solved within three to five years. The machine knew 250 words and six rules of grammar. The sentences had been carefully chosen to suit it.

Progress proved painfully slow. In 1966 a committee of American experts reported that machine translation was slower, less accurate and more expensive than human translation, and most of the funding disappeared. The difficulty lay in the approach. Linguists were trying to write down every rule of a language, together with all the exceptions, and there was no end to the exceptions.

Decades later, engineers took a different path. Instead of teaching the computer grammar, they gave it millions of sentences that had already been translated by people, such as the records of the Canadian parliament, which are published in English and French. The computer calculated which phrases were likely to correspond. Since about 2016, systems based on neural networks have gone further and processed whole sentences at a time, with a striking gain in fluency.

Fluency, however, can be deceptive. An older system that failed produced nonsense, and the reader was warned. A modern one may produce an elegant sentence that says something different from the original. For a menu or a hotel review, this hardly matters. For a contract or a medical record, it matters a great deal, and the more natural the result sounds, the less likely anyone is to check.
? inf|The reader can infer that the demonstration of 1954
+ gave a misleading impression of the machine's abilities.
- was a complete failure.
- was unknown to the general public.
- proved that translation could be automated within five years.
! המשפטים "carefully chosen to suit it". ההדגמה הצליחה, אבל בתנאים מותאמים. "made headlines" פוסל את unknown.
? det|According to paragraph 2, the early approach failed because
+ languages have too many irregularities to list.
- the funding was withdrawn too early.
- computers were too expensive.
- linguists refused to cooperate.
! "no end to the exceptions". הפסקת המימון היא תוצאה של הכישלון, לא הסיבה שלו: היפוך סיבה ותוצאה הוא מסיח נפוץ.
? pur|The Canadian parliament is mentioned as
+ a source of parallel texts.
- a customer of translation systems.
- a critic of machine translation.
- an example of poor translation.
! such as מציג דוגמה למה שלפניו: "sentences that had already been translated by people".
? inf|According to the author, errors made by modern systems are dangerous because they
+ are difficult to notice.
- are more frequent than in the past.
- occur mainly in hotel reviews.
- produce meaningless sentences.
! משפט אלגנטי שאומר משהו אחר. nonsense אפיין דווקא את המערכות הישנות.
? main|The text is mainly concerned with
+ the development of machine translation and a risk that accompanies it.
- the superiority of human translators.
- the history of the relations between IBM and universities.
- the difficulty of learning Russian.
! כותרת טובה מכסה את כל הפסקאות: ההיסטוריה (1–3) והסיכון (4).
? voc|In paragraph 4, "deceptive" means
+ misleading
- disappointing
- impressive
- mechanical
! שם העצם deception = הטעיה. ההמשך (says something different) מאשר. disappointing דומה בצליל בלבד.
#B Voice Assistants
When you speak to a voice assistant, your words [are recorded|record|are recording#tv#המילים מוקלטות: סביל.] and sent to a distant computer. The sound [is divided|divides itself in|has divided#tv#הצליל מחולק: סביל.] into tiny pieces, each of [which|them|what#rc#each of which מחבר משפט זיקה. them היה יוצר שני משפטים בלי חיבור.] is compared with recordings of [thousands|thousand|thousands'#qn#thousands of ברבים כשאין מספר לפניו. (two thousand ללא s).] of speakers. The system then guesses the [most likely|more likely|likeliest of#wf#הפלגה אחרי the: most likely.] word. It is wrong more often [than|then|as#cv#more ... than.] people realize. Accents [affect|effect|affects#cv#affect = פועל, להשפיע. effect = שם עצם.] the results, and [so|neither|as#rc#so does X = וגם X. אחרי משפט חיובי.] does background noise. [To improve|Improve|For improve#nf#To + פועל בפתיחה = כדי ל-.] the system, companies need more recordings, but many users are unwilling [to be|being|be#nf#unwilling + to + פועל.] recorded. Some assistants have [accidentally|accidental|accident#wf#מתאר את started: תואר הפועל.] started listening [without|unless|no#pr#without + ing.] being asked. Users [should|ought|have#md#should ללא to. ought ו-have דורשים to.] check the settings [of|at|on to#pr#the settings of their device.] their device and delete recordings they do not want [to keep|keeping|kept#nf#want + to + פועל.].
#C The Doctor and the Algorithm
A radiologist may examine tens of thousands of images in a year. Most show nothing unusual, and it is precisely this monotony that makes the work hazardous. Attention wanders, and an early tumour a few millimetres wide is easily missed. Software, which never gets tired or bored, would seem to be the ideal colleague.

The results of early studies were impressive. Programs trained on large collections of images learned to detect certain cancers and eye diseases about as well as specialists. Some commentators announced that radiologists would soon be out of work, and one prominent computer scientist suggested in 2016 that it was no longer worth training new ones. A decade later, hospitals in many countries are still short of them.

What went wrong with the prediction? In the first place, a test on a prepared set of images is not a hospital. Programs often perform worse when they are moved to a new clinic, where the machines, the patients and even the habits of the technicians are different. In one well-known case, a system for detecting pneumonia turned out to rely partly on marks showing in which hospital the picture had been taken. Since one hospital treated sicker patients, the mark was a useful clue, but it had nothing to do with the lungs.

In the second place, reading images is only a fraction of what radiologists do. They decide which examination is necessary, compare the picture with the patient's history and discuss the findings with surgeons. An algorithm that performs one of these tasks does not replace the person who performs them all. It may even increase the demand for that person: when images become cheaper to interpret, doctors order more of them.

The most interesting question is what happens when the two work together. One might expect a doctor assisted by a program to be better than either of them alone. This is sometimes the case. But several experiments have shown that doctors tend to ignore the program when it is right and they are confident, and to follow it when it is wrong and they are not. Trust, it seems, needs to be trained no less than software. Until we learn when to believe the machine and when to doubt it, the weakest component of the system may be neither the human nor the algorithm but the connection between them.
? inf|According to paragraph 1, radiologists make mistakes mainly because
+ the work is repetitive.
- they are poorly trained.
- tumours are becoming smaller.
- the images are of low quality.
! "it is precisely this monotony". monotony = repetitive.
? pur|The shortage of radiologists today is mentioned to
+ show that the prediction of 2016 was mistaken.
- encourage students to become radiologists.
- prove that software is useless.
- explain why images are expensive.
! ניבאו שלא יהיה בהם צורך, ובפועל חסרים. הפסקה הבאה פותחת ב-What went wrong with the prediction.
? det|The pneumonia system was unreliable because it
+ used information unrelated to the disease.
- had been tested on too few patients.
- could not read the marks on the pictures.
- was used only for the sickest patients.
! "it had nothing to do with the lungs". הסימן ניבא את בית החולים, לא את המחלה.
? com|Which of the following does the author use to explain why radiologists have not been replaced?
I. Programs may be less accurate in new surroundings.
II. Radiologists perform many different tasks.
III. Patients refuse to be diagnosed by machines.
+ I and II only
- II only
- I and III only
- I, II and III
! In the first place = I. In the second place = II. סירוב של מטופלים לא מוזכר, אף שהוא נשמע סביר.
? inf|The experiments described in the last paragraph suggest that doctors
+ do not always know when to rely on a program.
- always perform better with a program.
- refuse to work with programs.
- trust programs more than they trust colleagues.
! מתעלמים כשהיא צודקת ועוקבים כשהיא טועה. always ו-refuse קיצוניים מדי.
? par|"Trust ... needs to be trained no less than software" means that
+ learning to trust correctly is as important as training software.
- software needs more training than trust does.
- trust cannot be trained.
- doctors need less training than software.
! no less than = לא פחות מ-, כלומר לפחות באותה מידה. זו לא שלילה.
#D Self-Driving Cars
For years, engineers have promised that cars would soon drive [themselves|them|itself|oneself#rc#cars ברבים ופעולה על עצמן: themselves.]. The task has turned [out|up|into|over#pr#turn out to be = להתברר. turn up = להופיע.] to be harder than expected. A computer can [handle|hand|handy|hold on#co#handle a situation = להתמודד עם.] ordinary traffic well, but rare events are a [serious|heavy|hard|strong#co#a serious problem הוא הצירוף הטבעי.] problem. A child running after a ball, or a policeman directing traffic by hand, may [confuse|confusing|confess|conform#wf#may + פועל בסיס: confuse. confess = להתוודות.] the system. Engineers cannot program a response to [every|all|whole|each of#qn#every + יחיד. all דורש רבים.] possible situation. [Instead|Instead of|Although|Besides of#cn#Instead + פסיק ומשפט שלם.], cars learn from recordings of millions of kilometres. Critics argue that statistics are [misleading|misled|mistaken for|misplaced#wf#סטטיסטיקה שמטעה: misleading (פעיל).], since most of the driving takes [place|part|care|time off#co#take place = להתרחש. take part = להשתתף.] in good weather. Another question is who should be held [responsible|response|responsive|respond#co#hold someone responsible = לייחס אחריות.] when an accident [occurs|is occurred|causes|makes#tv#occur עומד, ואין לו סביל.]: the owner, the manufacturer or the programmer. So far, the law has not [kept|come|taken|got to#co#keep pace with = לעמוד בקצב.] pace with technology.

@ 10|Robots at work|טכנולוגיה והנדסה
#A Hands Are Harder Than Chess
In 1997 a computer defeated the world chess champion. No robot of that time, or for many years afterwards, could have set up the board. This contrast is known as Moravec's paradox, after the robotics researcher Hans Moravec, who observed that what is difficult for people is often easy for machines and vice versa.

The explanation is evolutionary. Abstract reasoning is a recent achievement of our species, and we find it exhausting because we are not particularly good at it. Seeing, walking and grasping, on the other hand, have been perfected over hundreds of millions of years. They seem effortless only because the enormous amount of calculation they require is hidden from us.

Consider picking up a strawberry. The hand must adjust to its shape before touching it, apply enough pressure to hold it but not enough to crush it, and respond within a fraction of a second if it begins to slip. An industrial robot, which can place a car door in exactly the same position ten thousand times, is helpless when each object is different from the last.

Soft robots offer one way out. Instead of calculating the position of every finger, engineers build grippers from flexible materials that simply take on the shape of whatever they touch. Part of the problem is thus solved by the material rather than by the computer. Such grippers already pack fruit and baked goods. They will not play the piano, but they suggest that intelligence does not reside solely in the brain, a point the octopus might have made long ago.
? det|Moravec's paradox refers to the fact that
+ tasks that people find simple may be hard for machines.
- computers play chess better than people do.
- robots learn faster than children.
- machines find every task difficult.
! השחמט הוא דוגמה לפרדוקס, לא ההגדרה שלו.
? inf|According to paragraph 2, we find walking easy because
+ we are not aware of the effort the brain invests in it.
- it requires very little calculation.
- it is a recent achievement of our species.
- we practise it every day.
! "seem effortless only because ... calculation is hidden from us". החישוב עצום, לא קטן.
? pur|The car door is mentioned in paragraph 3 to show that industrial robots
+ depend on uniform conditions.
- are stronger than human beings.
- often damage what they hold.
- have replaced factory workers.
! אלפי פעמים באותו מיקום לעומת helpless when each object is different.
? det|The advantage of soft grippers is that they
+ adapt to objects without complex calculation.
- calculate the position of each finger precisely.
- are stronger than metal ones.
- can perform any task a human hand can.
! "simply take on the shape". הנגינה בפסנתר פוסלת את any task.
? inf|The remark about the octopus implies that
+ parts of the body can share in the work of the brain.
- animals are more intelligent than robots.
- robots should be shaped like sea animals.
- octopuses have no brain.
! "intelligence does not reside solely in the brain". גם בלי ידע על תמנונים, המשפט עצמו נותן את התשובה.
? ref|"They" in the sentence "They seem effortless..." (paragraph 2) refers to
+ seeing, walking and grasping
- abstract reasoning and chess
- hundreds of millions of years
- our species
! כינוי ברבים מחזיר בדרך כלל לנושא המשפט הקודם.
#B Robots in the Warehouse
A large warehouse [may|must to|ought#md#may + בסיס = ייתכן. ought ו-must to שגויים כאן.] contain several million items. In the past, workers walked up to twenty kilometres [a|the|an#ar#פעמים או מרחק ליחידת זמן: a day = per day.] day to collect them. Today, small robots [carry|carries|are carried#tv#robots ברבים ופעיל: carry.] entire shelves to workers, [who|which|whose#rc#workers = אנשים: who.] remain in one place. This arrangement is efficient, [but|or|unless#rc#ניגוד.] it has changed the nature of the work. Employees complain that the pace [is set|sets|has set#tv#הקצב נקבע על ידי המכונה: סביל.] by the machine and that they have [little|few|a few#qn#time לא ספיר: little = כמעט אין.] time to rest. Injuries have [risen|raised|arisen up#cv#rise-rose-risen עומד. raise יוצא.] in some warehouses [instead of|rather|in place#rc#instead of + ing.] falling. Managers reply that robots do the [heaviest|heavier than|most heavy#wf#ה-the והשוואה לכולם: heaviest.] lifting. [Both|Either|Neither#qn#sides ברבים ו-may be right: Both.] sides may be right. When a dull task [is automated|automates|has automated#tv#המשימה עוברת אוטומציה: סביל.], the tasks that remain are often [even|yet more|very#wf#even + השוואה (duller) = אפילו יותר.] duller. The solution is [to involve|involve|involved#nf#The solution is to + פועל.] workers in the design of the system [before|prior|until to#pr#before + שם עצם. prior דורש to.] its installation.
#C Machines That Care
Japan has one of the oldest populations in the world. More than a quarter of its citizens are over sixty-five, and the number of young people available to look after them is shrinking. It is hardly surprising that the country has also become a laboratory for robots designed to assist the elderly. Some lift patients out of bed. Others remind them to take their medicine or lead them in morning exercises. The best known, a robotic seal called Paro, does nothing useful at all. It has soft white fur, responds to touch and makes the sounds of a baby seal.

Paro was introduced in the early 2000s for patients with dementia who could not keep a real pet. Studies have found that it can reduce anxiety and encourage conversation, not only with the machine but also among the patients themselves, who gather round it. The effects are modest, and some investigators have obtained similar results with an ordinary toy animal at a small fraction of the price.

More troubling than the question of whether such robots work is the question of whether they should be used. The sociologist Sherry Turkle once watched an old woman telling Paro about the loss of her child. The robot appeared to be listening. Everyone in the room was delighted, Turkle recalls, except herself. The woman was sharing one of the deepest experiences of human life with an object that understood nothing of it, while those who could have understood stood by and watched.

Defenders of the technology reply that the choice is seldom between a robot and a loving daughter. It is between a robot and an empty room. Nurses who have to care for thirty people at a time would gladly leave the heavy lifting to a machine if this gave them ten more minutes for conversation. In practice, things do not always turn out this way. Observers in Japanese nursing homes have reported that the machines themselves need to be moved, cleaned, charged and explained, so that they sometimes consume the very time they were meant to save.

There is probably no general answer. A device that helps a man to get to the bathroom without assistance protects his dignity; a device that pretends to love him may offend it. The distinction is worth keeping in mind, because the pressure to ignore it will be financial. Machines that perform care are expensive to develop but cheap to copy, whereas human attention cannot be mass-produced. It is to be feared that in the future it will be human contact, and not technology, that becomes a luxury.
? det|According to paragraph 1, Japan is a centre for care robots because of
+ a combination of ageing and a lack of young workers.
- its tradition of keeping pets.
- the low price of technology there.
- its excellent hospitals.
! שני נתונים בפסקה: הזדקנות + "the number of young people ... is shrinking".
? inf|The comparison with an ordinary toy animal suggests that
+ Paro's high price may not be justified.
- toys are dangerous for dementia patients.
- Paro has no effect whatsoever.
- patients prefer real animals.
! similar results ... at a small fraction of the price. ההשפעה modest אבל קיימת, ולכן no effect whatsoever מוגזם.
? inf|Turkle was disturbed by the scene because
+ people left the task of listening to a machine.
- the woman was not telling the truth.
- the robot failed to respond.
- the others in the room were sad.
! "those who could have understood stood by and watched". האחרים היו delighted.
? pur|The words "an empty room" are used by defenders of robots to argue that
+ the realistic alternative to a robot is often loneliness.
- robots require a great deal of space.
- families should visit more often.
- nursing homes are not full.
! seldom between a robot and a loving daughter. הם מנסחים מחדש את הבחירה.
? not|Which of the following is NOT mentioned as taking up the time of the staff?
+ Repairing broken robots
- Cleaning the robots
- Explaining how the robots work
- Moving the robots
! moved, cleaned, charged and explained. תיקון לא ברשימה. ברשימות כאלה פשוט מסמנים אחד-אחד.
? par|The last sentence expresses the fear that
+ only the wealthy will be cared for by people.
- technology will become too expensive.
- people will prefer machines to human beings.
- human contact will disappear completely.
! luxury = מותרות, כלומר זמין למי שיכול לשלם. זה לא "ייעלם לגמרי".
#D Drones on the Farm
Farmers have always walked their fields to see how the crops are [doing|making|being|going out#co#how X is doing = מה מצבו.]. Today a drone can [cover|discover|recover|uncover#cv#cover an area = לכסות שטח. ארבע מילים עם אותו שורש.] the same area in minutes. Its camera [detects|protects|detaches|directs#cv#detect = לזהות, לגלות.] changes in colour that are [invisible|invincible|invaluable|inevitable#cv#invisible = בלתי נראה. invincible = בלתי מנוצח.] to the human eye and may be an early [sign|signal of|signature|significance#co#an early sign of = סימן מוקדם.] of disease. The farmer can then spray only the plants that need [it|them|this one|its#rc#הכינוי מחליף ריסוס או טיפול: it.], [rather than|other than|more than|less than#cn#rather than = במקום.] the whole field. This saves money and [reduces|reducing|to reduce|reduced#tv#מבנה מקביל: saves and reduces.] the quantity of chemicals in the soil. Small farmers, however, cannot always [afford|effort|offer to|affect#cv#afford = להרשות לעצמו. effort = מאמץ.] such equipment. In some villages, they have joined [forces|powers|strengths|hands on#co#join forces = לאחד כוחות.] and bought a drone together. [Provided|Unless|In spite|Even#cn#Provided (that) = בתנאי ש-.] the rules for flying are respected, the technology is likely to [become|came|becoming|have become to#nf#likely to + פועל בסיס.] common.

@ 11|Building materials|טכנולוגיה והנדסה
#A Roman Concrete
The dome of the Pantheon in Rome has stood for almost nineteen centuries. It is still the largest dome in the world made of concrete without steel. Many modern concrete structures, by contrast, need repair after fifty years. What did Roman builders know that we do not?

Part of the answer has long been familiar. The Romans mixed lime with volcanic ash, which reacts to form an exceptionally stable material. In harbours, seawater even strengthened the mixture over time, as minerals grew inside its pores. A further clue has emerged more recently. Roman concrete contains small white lumps of lime, which used to be dismissed as the result of careless mixing. In 2023, a team of researchers proposed that they were there on purpose, or at least served one. When a crack forms and water enters, the lumps dissolve and the lime fills the gap. The material, in effect, repairs itself.

It would be wrong to conclude that modern engineers are inferior. Roman concrete sets slowly and is weaker in its early stages, whereas today's builders want to remove the supports within days. Moreover, we notice only the Roman buildings that survived; those that collapsed have left no trace. And modern concrete owes many of its problems to the steel bars that allow it to span great distances. When water reaches the steel, it rusts, expands and breaks the concrete from within.

Interest in the ancient recipe is nevertheless more than historical. The production of cement is responsible for about eight per cent of the world's carbon dioxide emissions. A material that lasts longer would have to be produced less often.
? det|The white lumps in Roman concrete were formerly believed to be
+ a sign of poor workmanship.
- a secret ingredient.
- a kind of volcanic ash.
- the cause of cracks.
! "dismissed as the result of careless mixing". used to be מסמן דעה ישנה, וזה מה ש-formerly שואל.
? inf|The statement "we notice only the Roman buildings that survived" warns the reader that
+ the quality of Roman building may be overestimated.
- Roman ruins should be protected.
- the Pantheon is in danger of collapse.
- the Romans built very few structures.
! זו הטיית ההישרדות: רואים רק את המוצלחים ומסיקים שכולם היו כאלה.
? det|Modern concrete frequently deteriorates because
+ the metal inside it is damaged by water.
- it contains too much lime.
- it sets too slowly.
- it is exposed to seawater.
! steel rusts, expands and breaks. המתח בין "sets slowly" (רומי) למודרני הוא מלכודת.
? inf|Roman concrete would not suit many builders today because
+ construction would take longer.
- volcanic ash is no longer available.
- it does not last long enough.
- it harms the environment.
! sets slowly מול want to remove the supports within days.
? pur|The figure of eight per cent is given in order to
+ explain why durable concrete matters today.
- show that cement is expensive.
- criticize Roman methods.
- prove that concrete should be banned.
! המשפט הבא נותן את ההיגיון: חומר עמיד = ייצור מועט יותר = פחות פליטות.
? voc|"Sets" in paragraph 3 means
+ hardens
- places
- arranges
- begins
! ל-set יש עשרות מובנים במילון. מחפשים את זה שמתאים לבטון: "to become firm or hard".
#B Building with Wood
Tall buildings [made of|made by|making of#nf#made of + חומר. made by + יוצר.] wood sound dangerous, but engineers are [increasingly|increasing|increased#wf#לפני תואר (confident): תואר הפועל.] confident about them. The material [they use|use they|that uses they#rc#זיקה מקוצרת: the material (that) they use.] is not ordinary timber. Thin layers [are glued|glue|are gluing#tv#השכבות מודבקות: סביל.] together, each at a right angle to the [next|nearest of|nextly#cv#each ... to the next = כל אחת לבאה.]. The result is [as|so|like#cv#as strong as: מבנה השוואה שווה.] strong as concrete but much lighter. In a fire, the outer layer turns [into|to be|in#pr#turn into = להפוך ל-.] charcoal, which protects the wood [beneath|low|down of#pr#the wood beneath = העץ שמתחת.]. An 18-storey building in Norway [was completed|has completed|completed itself#tv#תאריך (2019) + סביל: was completed.] in 2019. Trees absorb carbon dioxide as they grow, [so|because of|despite#rc#תוצאה: so.] a wooden building stores carbon [for as long as|since|until as#pr#for as long as = כל עוד.] it stands. The advantage is lost, however, [if|unless|whether#rc#מאבדים את היתרון אם היערות לא נשתלים מחדש: if.] forests are not [properly|proper|property#wf#מתאר את replanted: תואר הפועל. property = רכוש.] replanted. Builders [who|which|whom#rc#אנשים כנושא: who.] want to use wood must therefore know where it [comes|come|is come#tv#it + s. come עומד.] from.
#C The Bridge That Danced
On the morning of 7 November 1940, the Tacoma Narrows Bridge in the state of Washington began to twist. It had been open for only four months. During that time, drivers had nicknamed it Galloping Gertie, because the roadway rose and fell in the wind so noticeably that people came from far away for the pleasure of driving across it. Now, in a wind of about sixty-five kilometres per hour, which was strong but by no means exceptional, the movement changed. Instead of rising and falling, the roadway began to turn from side to side. An hour later, the central section broke off and fell into the water. The only victim was a dog.

The bridge had been designed by Leon Moisseiff, one of the most respected engineers in America. He had developed a theory according to which long suspension bridges could be lighter and more flexible than anyone had dared to build them. His design was elegant and saved a great deal of money. Its fault was not a miscalculation. Moisseiff had made sure that the bridge could resist the steady pressure of a wind far stronger than the one that destroyed it. What he had not considered was that wind could make a bridge move, and that the movement could feed on itself.

The collapse was filmed, and the film has been shown to generations of physics students as an illustration of resonance, the phenomenon by which small pushes, repeated at the right rhythm, produce a large movement, as when a child is pushed on a swing. Most specialists today regard this explanation as inaccurate. The wind did not push at a regular rhythm that happened to match that of the bridge. Rather, the twisting of the roadway altered the flow of air around it in such a way that the air increased the twisting. The bridge itself, so to speak, organized the forces that tore it apart.

The lesson was learned quickly. Since the 1940s, models of large bridges have been tested in wind tunnels before construction. The replacement bridge, opened in 1950, was deeper, heavier and stiffer. Other bridges of similar design were strengthened.

Henry Petroski, an engineer who wrote widely about failure, noted that disasters of this kind follow a pattern. A new type of structure is at first built with great caution. As it proves successful, engineers grow confident, and each design is a little bolder than the last, until something that nobody has thought of brings the series to an end. Success, in his view, teaches less than failure, for a bridge that stands tells us only that it has not fallen yet.
? inf|The nickname "Galloping Gertie" indicates that before the collapse the movement of the bridge was
+ considered entertaining rather than alarming.
- kept secret from the public.
- caused by the traffic.
- too slight to be noticed.
! "people came from far away for the pleasure". noticeably פוסל את האחרונה.
? det|The basic fault of Moisseiff's design was that it
+ ignored the way wind could set the bridge in motion.
- contained an error in calculation.
- assumed that the wind would be weaker.
- was too heavy and expensive.
! "Its fault was not a miscalculation" פוסל במפורש. היא עמדה בלחץ קבוע, אבל לא בתנועה.
? det|Most specialists reject the explanation of resonance because
+ the wind did not act at a regular matching rhythm.
- the bridge was too heavy to resonate.
- the film of the collapse was inaccurate.
- the wind was not strong enough.
! פסקה 3: "did not push at a regular rhythm that happened to match". ה-inaccurate מתייחס להסבר, לא לסרט.
? pur|The child on a swing is mentioned to
+ clarify a physical concept.
- show how the bridge really collapsed.
- criticize the teaching of physics.
- describe the feeling of drivers on the bridge.
! as when... = הדגמה של מושג התהודה. ההסבר הזה לגשר נדחה מיד אחר כך.
? inf|According to Petroski, engineering disasters are often the result of
+ growing confidence produced by earlier success.
- a lack of professional training.
- attempts to save money.
- unusually bad weather.
! "engineers grow confident, and each design is a little bolder". חיסכון מוזכר לגבי Moisseiff, לא בדברי Petroski.
? par|"The movement could feed on itself" (paragraph 2) means that the movement
+ could grow stronger by its own effect.
- could stop without any interference.
- used up the energy of the bridge.
- was too weak to cause damage.
! feed on itself = להזין את עצמו, לולאת משוב. מוסבר בפסקה 3: "the air increased the twisting".
#D Earthquakes and Buildings
Earthquakes seldom kill people; [collapsing|collapsed by|collapse|collapses#nf#בניינים קורסים: צירוף פעיל לפני שם עצם.] buildings do. Engineers have therefore developed ways to [reduce|decline|decrease of|shorten#co#reduce damage. decline עומד ואינו מקבל מושא במובן הזה.] the damage. One method is to [separate|separately|separation|separable#wf#is to + פועל.] the building from the ground by [means|way|ways|mean#pr#by means of = באמצעות.] of rubber supports, which [absorb|adsorbent|absolve|observe#cv#absorb = לספוג. observe = לצפות.] part of the movement. Another is to place a heavy ball near the top of a tower. When the tower moves in one direction, the ball swings in the [opposite|contrast|contrary to|against#co#in the opposite direction הוא צירוף קבוע.] direction. Such systems are [costly|cost|costing of|coast#wf#costly = יקר, תואר. שימו לב: מסתיים ב-ly אבל הוא תואר השם.], [yet|for|so|unless#cn#yet = ובכל זאת, ניגוד.] repairing a damaged building costs far more. The greatest challenge is not new buildings but [existing|exist|existence|exiting#wf#existing = קיים. exiting = יוצא.] ones, many of which were built [prior|before to|previous|former#pr#prior to = לפני. before בא ללא to.] to modern regulations. Owners are often [reluctant|relevant|reliant|resistant#cv#reluctant to + פועל = לא ששים. resistant to + שם עצם.] to strengthen them, for the danger seems [remote|removed|remove|remain#cv#a remote danger = סכנה רחוקה.].

@ 12|Exploring space|טכנולוגיה והנדסה
#A The Oldest Machines in Space
Two small spacecraft launched in the summer of 1977 are now the most distant objects ever made by human beings. Voyager 1 and Voyager 2 were built to study Jupiter and Saturn and were expected to operate for about five years. They have been working for nearly half a century.

Their long life is owed partly to luck and partly to caution. Engineers equipped them with duplicates of almost every essential system. The missions also exploited a rare arrangement of the outer planets, which occurs roughly once in 175 years, and which allowed each planet's gravity to throw the spacecraft on towards the next. Without this assistance, Voyager 2 could not have visited Uranus and Neptune, and no other spacecraft has been there since.

Keeping the machines alive has become a kind of archaeology. The computers on board have far less memory than the key of a modern car. Many of the people who programmed them have retired or died, and engineers sometimes have to search through paper documents from the 1970s. A signal travelling at the speed of light takes about a day to reach Voyager 1, so that the answer to any question arrives two days after it is asked.

Electricity is supplied by the decay of a radioactive material, and there is a little less of it every year. One by one, the instruments are being switched off. Yet even in silence the spacecraft will continue on their way. Each carries a golden record containing greetings in fifty-five languages, music and the sounds of the Earth. It is unlikely that anyone will ever play it. Those who prepared it knew this perfectly well, and regarded it chiefly as a message to ourselves.
? inf|The Voyager spacecraft have
+ far exceeded their designers' expectations.
- failed to complete their original task.
- been repaired several times in space.
- worked exactly as long as planned.
! תוכננו לכ-5 שנים ופועלים קרוב ל-50. exceed expectations = לעלות על הציפיות.
? det|The rare arrangement of the planets was important because it
+ enabled the spacecraft to gain speed from each planet.
- brought the planets closer to the Earth.
- protected the spacecraft from radiation.
- made communication easier.
! "each planet's gravity to throw the spacecraft on towards the next".
? pur|The author compares the work to archaeology because the engineers
+ have to rely on old documents and outdated technology.
- are looking for ancient objects.
- are mostly close to retirement.
- work very slowly.
! המשך הפסקה מסביר: מחשבים זעירים ומסמכי נייר משנות ה-70.
? inf|The instruments are being switched off in order to
+ save the limited power that remains.
- prevent radioactive pollution.
- make the signals travel faster.
- protect the golden record.
! פחות חשמל בכל שנה, ולכן מכבים אחד-אחד. הסיבה נרמזת ברצף המשפטים ולא נאמרת במילה because.
? inf|The people who prepared the golden record believed that it
+ was meaningful mainly for people on Earth.
- would certainly be found.
- would improve communication with Voyager.
- should contain only music.
! "a message to ourselves". knew this = ידעו שזה לא סביר שיימצא.
? ref|"It" in the phrase "there is a little less of it every year" refers to
+ electricity
- radioactive decay
- memory
- the signal
! הצבה: "there is a little less electricity every year". נושא המשפט הוא Electricity.
#B Living on the Space Station
Astronauts on the International Space Station see the sun [rise|rises|to rise#nf#see + מושא + פועל בסיס, ללא to.] sixteen times a day. They have to exercise for [about two hours|two hours about|about two hour#qn#רבים אחרי two, ו-about לפני המספר.] every day, because muscles and bones [become|becomes|are become#tv#נושא ברבים: become.] weaker [when|during|despite#rc#when + משפט. during + שם עצם.] they do not have to support the body. Water is too heavy [to be brought|to bring it|bringing#nf#too + תואר + to be + V3 (סביל).] from Earth in large quantities, so nearly all of it [is recycled|recycles|recycled#tv#המים ממוחזרים: סביל.]. Even sweat [is collected|collects|has collected#tv#סביל.] and purified. Sleeping bags are attached to [the|a|0#ar#הקירות של התחנה, ידועים: the.] walls, since [there is|it is|is#rc#there is no... = אין.] no up or down. Many astronauts say that [the most|most of|the more#wf#הפלגה: the most difficult.] difficult moment is the return. After six months [in|on|at#pr#in space, ללא the.] space, some can [hardly|hard|not hardly#wf#hardly = בקושי. hard = קשה, חזק.] stand. Others [forget|forgot to|forgetting#tv#הרגל כללי: Present Simple.] that objects fall and let go of a cup, [expecting|expected|expects#nf#תוך ציפייה: צירוף ing עם אותו נושא.] it to float. They describe the experience [as|like it|for#cv#describe X as Y.] unforgettable, and [few|a few|little#qn#few = כמעט אף אחד לא מתחרט. a few היה הופך את המשמעות.] regret it.
#C Rubbish in Orbit
In February 2009, two satellites collided some 790 kilometres above Siberia. One belonged to an American telephone company and was in operation; the other was a Russian military satellite that had been dead for years. They met at a speed of more than ten kilometres per second. In an instant, two objects became roughly two thousand, each large enough to be tracked from the ground, and many thousands of others too small to follow.

The accident did not surprise Donald Kessler. In 1978, while working for NASA, he had published a paper predicting that as the number of objects in orbit grew, collisions between them would become the main source of new fragments. Each collision would make further collisions more likely. Beyond a certain density, the process would continue even if nothing more were launched. In the popular imagination, the Kessler syndrome is an explosion that destroys everything in a few hours. In reality it would be slow, a matter of decades, and some researchers believe that at certain heights it has already begun.

At such speeds, size is a poor guide to danger. A piece of metal one centimetre wide strikes with the energy of a hand grenade. The windows of the space shuttle repeatedly had to be replaced because of damage which, in at least one case, was traced to a flake of paint. The International Space Station can be moved out of the way of large objects, provided that they are detected in time, and is shielded against tiny ones. It is those in between that cause concern: too small to be tracked, too large to be stopped.

The obvious remedy is to stop adding to the problem. International guidelines have long recommended that satellites in low orbits be removed within twenty-five years of the end of their mission, and the United States has shortened the period to five for satellites that it licenses. Guidelines, however, are not laws. Removing what is already there is technically possible. Engineers have tested nets, harpoons and magnets. But nobody has found a convincing answer to the question of who should pay, and there is a legal obstacle as well. Under a treaty of 1967, an object launched into space remains the property of the state that launched it, forever, even when it is nothing but scrap. A country that removed another's dead satellite might be accused of theft, and a machine that can seize an old satellite can equally well seize a working one.

Economists recognize the situation. Like the ocean and the atmosphere, near-Earth space is used by all and owned by none. Each user enjoys the full benefit of launching a satellite and bears only a tiny share of the damage. Under such conditions, reasonable individual decisions add up to an unreasonable result.
? det|The collision of 2009 was serious mainly because it
+ produced a large number of new fragments.
- caused damage on the ground in Siberia.
- interrupted telephone services worldwide.
- led to a military conflict.
! "two objects became roughly two thousand". Siberia היא רק המקום שמעליו זה קרה.
? inf|In paragraph 2, the author corrects the popular belief that the Kessler syndrome
+ would take place very quickly.
- was predicted in 1978.
- has already begun.
- depends on the number of objects.
! In the popular imagination ... In reality. הניגוד הוא "a few hours" מול "decades".
? inf|The objects that cause most concern for the Space Station are those of medium size because
+ neither of the two means of protection is effective against them.
- they are the most numerous.
- they move faster than the others.
- they consist of metal.
! גדולים: מתחמקים. קטנים: מיגון. הבינוניים: too small to be tracked, too large to be stopped.
? com|Which of the following are mentioned as obstacles to cleaning up space?
I. The cost
II. The lack of any suitable technology
III. The law of ownership
IV. Fear of misuse
+ I, III and IV only
- I and II only
- II, III and IV only
- I, II, III and IV
! II שגוי: "technically possible". IV: מכונה שיכולה לתפוס לוויין מת יכולה לתפוס גם פעיל.
? pur|The ocean and the atmosphere are mentioned as examples of
+ resources that belong to nobody and are therefore overused.
- places polluted by satellites.
- areas protected by international law.
- environments that recover quickly.
! "used by all and owned by none". זו הטרגדיה של נחלת הכלל.
? par|"Size is a poor guide to danger" means that
+ even small objects can cause great damage.
- small objects are always more dangerous than large ones.
- it is difficult to measure the size of objects.
- large objects are not dangerous.
! poor guide = לא מנבא טוב. לא נאמר שקטנים מסוכנים יותר, אלא שגודל אינו מדד.
#D Mars
Mars is often described as the planet most [similar|same|alike|like to#co#similar to. alike לא בא לפני to, ו-same דורש the + as.] to our own, but it is a hostile place. The atmosphere is so [thin|slim|narrow|skinny#co#thin atmosphere/air. narrow לרוחב.] that water would boil at body temperature. A journey there would take [between|from|among|for#pr#between X and Y.] seven and nine months, during which the crew would be [exposed|explored|expressed|exported#cv#exposed to = חשוף ל-.] to dangerous radiation. Everything they needed would have to be brought along or [produced|product|produce|producing#nf#would have to be brought or produced: V3 במבנה מקביל.] on the spot. An experiment carried out by NASA has [demonstrated|been demonstrated|demonstrating|demonstration#tv#הניסוי הדגים: has + V3, פעיל.] that oxygen can be made from the Martian atmosphere, [albeit|despite|even|however in#cn#albeit = אם כי, לפני צירוף קצר.] in small amounts. Supporters claim that humanity should not [put|set in|lay|hold on#co#put all your eggs in one basket: ניב.] all its eggs in one basket. Opponents [respond|answer to|replay|reply to#co#respond that + משפט. replay = להשמיע שוב.] that robots can do the [job|work of|labour|occupation#co#do the job = לעשות את העבודה הנדרשת.] at a fraction of the [cost|coast|expense of|value#co#at a fraction of the cost: ביטוי קבוע.]. The debate is unlikely to be [settled|sat|set out|sorted of#co#settle a debate = להכריע בוויכוח.] soon.
`);
