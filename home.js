/* Veritas homepage behaviour: FAQ accordion, hero parallax, playbook and contact forms. Moved out of index.html on 29 Nov 2026. */
function openDiagnostic(e){
  if(e)e.preventDefault();
  const d=document.getElementById('owner-diagnostic');
  d.style.display='block';
  setTimeout(()=>d.scrollIntoView({behavior:'smooth',block:'start'}),60);
}

function runDiagnostic(){
  const form=document.getElementById('diagForm');
  const questions=['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15'];
  let score=0,answered=0,missing=[];
  questions.forEach((q,i)=>{
    const v=form.querySelector(`input[name="${q}"]:checked`);
    if(v){answered++;score+=parseInt(v.value);}
    else missing.push(i+1);
  });
  if(answered<questions.length){
    alert(`Please answer all 15 questions before seeing your results. Missing: Q${missing.join(', Q')}.`);
    return;
  }
  showResults(score);
}

function showResults(score){
  document.getElementById('diagForm').style.display='none';
  const pct=Math.round((1-(score/30))*100);
  let verdict,tier,findings=[];

  if(score<=6){
    verdict='Strong owner oversight';tier='low';
    findings=[
      {sev:'',title:'Reporting structure is working',body:'Your hotel reporting gives you the visibility needed to make ownership decisions. Continue to review independently at least annually.'},
      {sev:'',title:'Consider independent benchmarking',body:'Even strong reporting benefits from an external perspective. A periodic independent review can confirm what\'s working and surface what isn\'t visible from inside.'}
    ];
  } else if(score<=14){
    verdict='Moderate gaps — worth addressing';tier='medium';
    findings=[
      {sev:'medium',title:'Reporting depth is limited',body:'You\'re receiving performance data, but it may not give you the full picture needed for ownership decisions. Key metrics — GOP, channel contribution, cost-per-booking — may not yet be part of the standard report.'},
      {sev:'medium',title:'Commercial performance visibility is partial',body:'You have a general sense of how your hotel is performing commercially, but may lack the data to act decisively on pricing, distribution, or channel strategy.'},
      {sev:'',title:'Governance structure could be formalised',body:'Operating decisions appear to be made without a written authority framework. This creates risk if key personnel change.'}
    ];
  } else {
    verdict='Significant gaps — owner position at risk';tier='high';
    findings=[
      {sev:'high',title:'Owner reporting is insufficient for asset oversight',body:'The level of reporting you receive does not give you the visibility expected for an asset of this value. Key performance metrics, cost detail and channel data are not yet part of your regular reporting.'},
      {sev:'high',title:'Commercial performance is largely unmonitored',body:'OTA dependence, commission costs, rate strategy, and channel contribution appear to be handled day to day without a structured owner-level review. This is where margin leakage most commonly occurs.'},
      {sev:'medium',title:'Operational governance is informal or absent',body:'Operating decisions, capital expenditure, and staff authority appear to be managed without a formal framework approved by ownership. This creates significant continuity and accountability risk.'},
      {sev:'medium',title:'No external benchmark yet',body:'Your results have not yet been benchmarked against the market by an outside reviewer. A shared, independent read helps owner and team plan from the same numbers.'}
    ];
  }

  const findingHtml=findings.map(f=>`
    <div class="finding ${f.sev}">
      ${f.sev?`<div class="f-flag">${f.sev==='high'?'High priority':'Worth addressing'}</div>`:''}
      <h3>${f.title}</h3>
      <p>${f.body}</p>
    </div>
  `).join('');

  document.getElementById('diag-results').innerHTML=`
    <div class="res-score-box">
      <div class="res-score-num">${pct}<span style="font-size:1.5rem">%</span></div>
      <div class="res-score-meta">
        <div class="rs-label">Owner oversight score</div>
        <div class="rs-verdict">${verdict}</div>
      </div>
    </div>
    <p class="res-intro">Based on your answers, here are the areas that most need attention. These findings are indicative — a conversation with Vaishakh will give you a more precise picture of where your hotel stands.</p>
    <div class="finding-list">${findingHtml}</div>
    <div class="res-cta">
      <h3>Discuss your results confidentially</h3>
      <p>Vaishakh Surendran will review your situation and tell you honestly whether Veritas can help — and if so, what that looks like. There is no obligation and no pitch.</p>
      <a href="#contact" class="btn-cta">Request a confidential discussion</a>
      <span class="res-contact">vaishakh@veritashospitalityadvisors.in · +91 90722 33008</span>
    </div>
    <button class="restart-link" data-on-click="restartDiag">Restart diagnostic</button>
  `;

  document.getElementById('diag-results').style.display='block';
  setTimeout(()=>document.getElementById('diag-results').scrollIntoView({behavior:'smooth',block:'start'}),60);
}

function restartDiag(){
  document.getElementById('diagForm').reset();
  document.getElementById('diagForm').style.display='block';
  document.getElementById('diag-results').style.display='none';
  document.getElementById('diag-results').innerHTML='';
  document.getElementById('owner-diagnostic').scrollIntoView({behavior:'smooth',block:'start'});
}

// FAQ accordion
document.querySelectorAll('.faq-item').forEach(item=>{
  item.addEventListener('click',()=>{
    const isOpen=item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(el=>el.classList.remove('open'));
    if(!isOpen)item.classList.add('open');
  });
});

// Subtle hero parallax
window.addEventListener('scroll',()=>{
  const bg=document.getElementById('heroBg');
  if(bg)bg.style.transform=`scale(1.06) translateY(${window.scrollY*0.18}px)`;
},{passive:true});

// ── BLOG DRAWER DOM (appended dynamically) ──
(function(){
  const drawer=document.createElement('div');
  drawer.id='blogDrawer';
  drawer.className='blog-drawer';
  drawer.setAttribute('role','dialog');
  drawer.setAttribute('aria-modal','true');
  drawer.innerHTML=`
    <div class="blog-drawer-overlay" data-on-click="closePost"></div>
    <div class="blog-drawer-panel">
      <button class="drawer-close" data-on-click="closePost" aria-label="Close">✕</button>
      <p class="drawer-tag" id="drawerTag"></p>
      <p class="drawer-title" id="drawerTitle" role="heading" aria-level="2"></p>
      <div class="drawer-body" id="drawerBody"></div>
      <div class="drawer-sources" id="drawerSources" style="display:none"></div>
      <div class="drawer-cta">
        <p>Veritas works exclusively for independent hotel owners — reviewing commercial performance, operational governance, and owner reporting.</p>
        <a href="#contact">Discuss Confidentially with Vaishakh →</a>
      </div>
    </div>`;
  document.body.appendChild(drawer);
})();

// ── BLOG DATA ──
const POSTS={
  i1:{tag:'Market Reality',title:"India's hotel market is strong. That is not the same as your hotel being profitable.",body:`<p>India's 2025 hotel figures make for cheerful reading: Horwath HTL recorded 64% occupancy, an average daily rate of ₹8,624 and RevPAR of ₹5,522 in its tracked market. HVS ANAROCK puts nationwide occupancy in the 63–65% range. Neither report tells an individual owner what was left after commissions, payroll, utilities, debt service and necessary repairs.</p><p>That distinction matters most when a hotel is busy. Full rooms can delay a difficult conversation about rate discipline or operating costs; the team is occupied, revenue is moving, and the month feels successful. Then the owner's bank account tells a less satisfying story.</p><p>Begin with three reconciliations: rooms sold to net room revenue after distribution costs; department revenue to contribution after direct costs; and reported operating profit to actual cash available after agreed obligations. Compare the same periods and explain unusual events. Do not use the national RevPAR as a target for a small independent property: location, segment, accounting and sample coverage differ.</p><p>The useful question is not whether India had a good year. It is which part of that good year reached your property's bottom line.</p>`,sources:'Sources: Horwath HTL, India Hotel Market Review 2025 · HVS ANAROCK, India Hospitality Industry Overview 2025'},
  i2:{tag:'Competition',title:"The 64,118-key question for independent hotels",body:`<p>HVS ANAROCK reports approximately 64,118 keys signed across 586 branded properties during 2025. These are signings, not 64,118 rooms already available to book: openings numbered roughly 14,199 rooms across 176 properties. An owner who treats pipeline as immediate competition risks reacting too early; an owner who ignores it entirely may react too late.</p><p>Build a competitor map with three dates: announcement, expected opening and actual opening. Add segment, likely guest, location, event capacity and visible price position. A new branded business hotel near an airport could matter more to your corporate accounts than a luxury resort in the same district.</p><p>Then identify what a chain cannot easily reproduce. It might be a local relationship, a quicker decision about group needs or genuinely consistent service. 'We are independent' is not an advantage by itself. Independence has commercial value only when guests or buyers notice it.</p><p>Before spending on a renovation in response to a brand announcement, ask which customers are truly at risk and which investments would protect a reason to book.</p>`,sources:'Source: HVS ANAROCK, India Hospitality Industry Overview 2025'},
  i3:{tag:'Demand',title:"India's domestic travel boom is not a room-night forecast",body:`<p>The Ministry of Tourism's beta dashboard lists approximately 4,287 million domestic tourist visits in 2025, up 45.55% on 2024. A tourist visit is not a unique traveller, a hotel booking or a night in your district. A property budget built by applying that national growth rate to its own room nights would confuse three different measures.</p><p>HVS ANAROCK's May 2026 report estimated roughly 4,548 million visits for 2025, a different figure from the ministry dashboard. Different vintages or definitions may explain the gap; until reconciled, use the official dashboard with its beta caveat for a dated national reference, and do not quietly combine the two.</p><p>For a useful local forecast, start with actual demand: occupied room nights by day of week and source market; booking lead time; major dates; and how much new supply is coming online. Ask local organisers and corporate buyers what is changing.</p><p>National tourism growth tells you where to investigate. Your own booking book tells you what to staff and price for.</p>`,sources:'Sources: Ministry of Tourism beta dashboard (2025 data) · HVS ANAROCK, India Hospitality Industry Overview 2025'},
  i4:{tag:'Pilgrimage Travel',title:"Pilgrimage demand calls for an operating plan, not only a higher tariff",body:`<p>Pilgrimage-led travel is a serious hotel-market theme. Horwath HTL names religious destinations among its 2025–26 opportunities; a February 2025 Ministry of Tourism answer lists Gaya, Nalanda, Dwarka and Prayagraj among destinations identified under Swadesh Darshan 2.0. Being on a development list is not a guarantee of completed infrastructure or room demand.</p><p>For an owner near a pilgrimage circuit, the questions are practical. Which arrival times are common? Do families need early check-in or secure luggage storage? Can the kitchen reliably serve the food guests expect? How will housekeeping handle compressed departures? These answers may matter more than a new campaign promising 'spiritual experiences'.</p><p>Separate ordinary weeks from festival peaks when setting rates and staffing. Record cancellations, group terms and the costs of temporary labour. Resist investing around a single extraordinary event without testing the baseline demand that remains afterwards.</p><p>The opportunity is not simply to charge more when a destination becomes busy. It is to be the property that works properly when every arrival happens at once.</p>`,sources:'Sources: Horwath HTL, India Hotel Market Review 2025 · Ministry of Tourism parliamentary answer on Swadesh Darshan 2.0, February 2025'},
  i5:{tag:'Pricing',title:"Five-star rates in the headlines, a different decision at your desk",body:`<p>Horwath HTL reports ₹8,624 average daily rate across its covered Indian hotel market in 2025, up 8.6% year on year. It also reports Mumbai occupancy of 77.1% among major markets, with Udaipur leading reported ADR at around ₹15,900. Those figures show how differently local markets behave. They are context, not a price list for an owner-operated hotel.</p><p>A useful rate decision starts with your own comparable dates. Look at booking pace, local events, segment and channel mix, cancellation exposure and the minimum contribution you need from a room. Review where you lost business at a high rate and where you sold out too early at a low one.</p><p>Do not raise every tariff by the national ADR growth rate. Nor should a weaker day automatically trigger a discount. If the guest mix changes, so can service costs and the value of keeping inventory available for a later booking.</p><p>Price is a decision about the next available room, not an annual headline pasted into a rate card.</p>`,sources:'Source: Horwath HTL, India Hotel Market Review 2025'},
  i6:{tag:'Distribution',title:"A booking channel can bring revenue and still disappoint the owner",body:`<p>An online travel agency can fill a room you might otherwise leave empty. It can also take a commission, encourage a discount or generate bookings with different cancellation behaviour. Neither 'leave the OTAs' nor 'fill every room' is a complete commercial strategy.</p><p>Take a representative period and compare channels on the same basis: realised room revenue after taxes treated consistently, discounts, commissions, payment costs, marketing spend attributable to direct bookings and cancellations. Then consider the incremental cost of serving each occupied room. Do not count an OTA booking as lost direct business unless there is evidence you could have captured that guest yourself.</p><p>Ask the reservations team where direct enquiries fail: no answer, confusing rates, difficult payment or weak follow-up. Sometimes the cheap improvement is a clearer booking process, not a costly campaign.</p><p>India's tracked hotel RevPAR increased in 2025. A rising market makes this channel calculation more — not less — important: higher headline revenue can conceal an expensive acquisition mix.</p>`,sources:'Source: Horwath HTL, India Hotel Market Review 2025'},
  i7:{tag:'Pipeline',title:"What a competitor pipeline actually tells a hotel owner",body:`<p>Published pipeline headlines describe proposed future supply within a publisher's own definitions, not a verified operating room count. The verified HVS ANAROCK overview (8 May 2026) instead reports approximately 64,118 signed keys and 14,199 opened rooms during calendar 2025 — figures that should not be combined with an unverified pipeline total.</p><p>That distinction should change how an owner reads industry announcements. A signing may affect lender sentiment or recruitment long before it affects occupancy. A finished property on your road is a different matter. Track the probability and timing of each local project, not just the press-release count.</p><p>Make one page per credible competitor: proposed opening quarter, guest segments, meeting space, rate positioning and evidence that construction is progressing. Revisit quarterly. The point is not to obsess over every development. It is to give your sales and capital decisions a realistic clock.</p><p>Pipeline is a warning to investigate. It is not a reason to cut tonight's rate.</p>`,sources:'Source: HVS ANAROCK, India Hospitality Industry Overview, 8 May 2026'},
  i8:{tag:'Events',title:"The Indian wedding boom should be judged by contribution",body:`<p>HVS ANAROCK identifies weddings as a significant driver of seasonal demand in Indian hospitality. That matters to a hotel with banquet space, but a large event invoice can make a poor business decision look attractive.</p><p>Consider the complete event: venue rental, catering and room revenue, then food cost, temporary labour, utilities, commissions, decoration obligations, credit terms and any regular rooms displaced by the block. A Saturday wedding could be profitable and still be less profitable than the business it replaces. Conversely, a weekday event might support rooms that would otherwise sit empty.</p><p>Have sales and finance agree on an event contribution sheet before quoting. Record minimum guest counts, release dates for blocked rooms and deposit rules. After the event, compare actual consumption with the quotation; use the differences to improve the next proposal.</p><p>The question is not 'How many weddings did we host?' It is 'Which weddings earned enough for the space, rooms and attention they consumed?'</p>`,sources:'Source: HVS ANAROCK, India Hospitality Industry Overview 2025'},
  i9:{tag:'Infrastructure',title:"New tourism infrastructure does not arrive on your opening date",body:`<p>India's Swadesh Darshan 2.0 programme is designed to develop sustainable destinations. A February 2025 parliamentary reply said 58 destinations had been identified and 34 projects sanctioned at that point; identification, sanction and completion are different milestones. Those figures are a dated snapshot, not a live count for 2026.</p><p>If your property sits near a proposed attraction, map the actual guest journey. Is the road open? Is the attraction operating? Can visitors stay overnight or is it a day trip? Which months are suitable, and what nearby accommodation is opening?</p><p>A small test beats a large speculative commitment: partner with a local guide, build one itinerary, measure enquiries and the actual conversion to room nights. Only then consider rooms, vehicles or event space tailored to a forecast that has not yet arrived.</p><p>An announced destination is a reason to conduct fieldwork, not an occupancy guarantee.</p>`,sources:'Source: Ministry of Tourism parliamentary answer on Swadesh Darshan 2.0, February 2025'},
  i10:{tag:'Source Markets',title:"When inbound travel softens, know which guests you actually rely on",body:`<p>The Ministry of Tourism's beta dashboard reports 9.15 million foreign tourist arrivals for 2025, down 8.07% from 2024, while domestic tourist visits rose. HVS ANAROCK uses an estimated 9.02 million foreign arrivals in its May 2026 report. They are not interchangeable figures: source dates and estimation methods differ.</p><p>For an independent hotel, the operational question is whether inbound guests represent 2% or 60% of room nights — and in which months. Split your bookings into domestic leisure, business, groups and relevant inbound markets; note length of stay, lead time, cancellations and spend outside rooms.</p><p>If a source market weakens, do not automatically replace it with a broad domestic discount. The alternative guest may have a different booking window, room preference and service need. Test a specific replacement segment and monitor contribution.</p><p>National headlines are useful signals. Your own source-market ledger should drive the response.</p>`,sources:'Sources: Ministry of Tourism beta dashboard (2025 data) · HVS ANAROCK, India Hospitality Industry Overview 2025'},
  e1:{tag:'Reporting',title:"The owner should never have to ask what happened to the cash",body:`<p>A hotel can send an owner three reports and answer none of the questions that matter. Occupancy is up; wages are up; the bank balance is down. Each number might be correct. Together they still require an explanation.</p><p>Start the monthly review with last month's owner-approved plan. What changed in rooms sold, average rate and net channel revenue? Which costs moved because volume changed, and which moved for another reason? What payments are due soon? Identify the person responsible for each corrective action and the date the owner will hear back.</p><p>A dashboard does not replace a conversation. If the GM and accountant use different revenue definitions, settle that first. If a capex bill is affecting cash but not the operating result, say so rather than blaming the team for 'weak profit'.</p><p>The best owner report is short enough to be read and precise enough to be challenged. Its purpose is to make a decision possible, not to make the month look tidy.</p>`,sources:''},
  e2:{tag:'Governance',title:"The family hotel has two org charts",body:`<p>Every family hotel has a formal organisation chart. Many also have an informal one: who can promise a discount, who can approve a supplier, whose call overrides the GM's. The second chart is where apparently sensible plans can stop moving.</p><p>An outside adviser will not solve this by arriving with a dashboard. First ask the family which decisions belong to ownership, which the GM can make, and which require more than one family member. Put those answers into a short decision-rights sheet. Then tell the operating team the same thing.</p><p>This is not a case for stripping the family out of its business. Indian family-business research describes the tension around professionalisation and governance; it does not imply every family hotel has the same conflict. The practical aim is fewer surprises and less rework.</p><p>If a proposed change fails three times, ask whether the numbers were wrong — or whether the approval route was never agreed.</p>`,sources:'Reference: Professionalising Indian Family Firms, SAGE, February 2020'},
  e3:{tag:'Remote Ownership',title:"An absentee owner needs exceptions, not another daily spreadsheet",body:`<p>Owners who are not on the property every morning face a peculiar problem: they can be copied on every operational message and still miss the one decision that matters. Information is plentiful; interpretation is scarce.</p><p>Set a regular review of a small number of agreed exceptions: unusual rate drops, unresolved guest-service incidents, large unbudgeted spending, late receivables and repeated variance against an agreed target. Each exception should have a responsible person, a proposed response and an escalation deadline. The owner should also know what is routine and does not require approval.</p><p>Ask the GM to challenge the exception list. If every issue goes to the owner, accountability has not improved; it has merely moved upstairs. If nothing does, the system may be hiding uncomfortable news.</p><p>Good oversight lets a remote owner step back without becoming the last person to find out.</p>`,sources:''},
  e4:{tag:'Brand Decisions',title:"Should an independent hotel take a brand? Start with the contract, not the flag",body:`<p>A brand can offer reach, systems and recognition. It also comes with fees, standards and obligations that change the owner's freedom to spend and decide. Neither remaining independent nor signing a flag is automatically the brave choice.</p><p>Build two comparable cases: independent and affiliated. Include one-time conversion costs, recurring fees, reservation costs, capex required to meet standards, any realistic revenue uplift, and the timing of cash flows. Stress-test the brand's forecast against slower growth, delayed renovations and the actual guests your property serves. Have qualified legal and financial advisers review the contract and tax implications.</p><p>This decision is becoming more salient as brands sign deeper into India's non-metro markets: HVS ANAROCK reports 64,118 branded keys signed during 2025, across 586 properties. Signings do not prove every independent should join them.</p><p>The useful question is not 'Will the flag raise ADR?' It is 'What return remains for this owner, under this agreement, after all commitments?'</p>`,sources:'Source: HVS ANAROCK, India Hospitality Industry Overview 2025'},
  e5:{tag:'Performance',title:"Stop calling a full hotel a successful hotel",body:`<p>A sold-out night can be satisfying. It can also be a clue that you sold too cheaply, accepted an expensive channel mix or filled the property with guests who generate costs the rate does not cover. You need the context before declaring victory.</p><p>Look at three dates: a night that sold out early, one that filled late and one that stayed quiet. Compare realised rate, channel costs, cancellations, add-on spend and the operational burden. What did you know when rates were set? What would you do differently next time?</p><p>Horwath HTL reports 64% occupancy and ₹5,522 RevPAR across its tracked market for 2025. Those benchmarks are useful background, not proof a particular owner's 80% occupancy was good or bad; market mix and accounting differ.</p><p>A useful owner question follows each busy period: 'What did this demand earn us — and what did we give up to capture it?'</p>`,sources:'Source: Horwath HTL, India Hotel Market Review 2025'}
};

function switchTab(name,btn){
  document.querySelectorAll('.btab').forEach(b=>b.classList.remove('active'));
  document.querySelectorAll('.blog-panel').forEach(p=>p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('tab-'+name).classList.add('active');
}

function openPost(id){
  const p=POSTS[id]; if(!p)return;
  const d=document.getElementById('blogDrawer');
  document.getElementById('drawerTag').textContent=p.tag;
  document.getElementById('drawerTitle').textContent=p.title;
  document.getElementById('drawerBody').innerHTML=p.body;
  const src=document.getElementById('drawerSources');
  if(p.sources){src.innerHTML='<p>'+p.sources+'</p>';src.style.display='block';}
  else{src.style.display='none';}
  d.classList.add('open');
  document.body.style.overflow='hidden';
}

function closePost(){
  document.getElementById('blogDrawer').classList.remove('open');
  document.body.style.overflow='';
}

document.addEventListener('keydown',e=>{if(e.key==='Escape')closePost();});

function submitGate(e){
  e.preventDefault();
  const name=document.getElementById('gate-name').value.trim();
  const email=document.getElementById('gate-email').value.trim();
  if(!name||!email)return;
  // In production: POST to your endpoint / Mailchimp / etc.
  // For now: show the success state immediately
  document.getElementById('gateFormWrap').style.display='none';
  document.getElementById('gateSuccess').style.display='block';
  // Optional: send to a mailto as fallback notification
  const hotel=document.getElementById('gate-hotel').value.trim();
  const body=encodeURIComponent(`Playbook download request\nName: ${name}\nEmail: ${email}\nHotel: ${hotel||'(not provided)'}`);
  fetch(`https://formsubmit.co/ajax/vaishakh@veritashospitalityadvisors.com`,{
    method:'POST',
    headers:{'Content-Type':'application/json','Accept':'application/json'},
    body:JSON.stringify({name,email,hotel:hotel||'',_subject:'Playbook download — '+name,_captcha:'false'})
  }).catch(()=>{}); // silent — success shown regardless
}
function submitContact(e){
  e.preventDefault();
  var name=document.getElementById('cf-name').value.trim();
  var email=document.getElementById('cf-email').value.trim();
  var hotel=document.getElementById('cf-hotel').value.trim();
  var message=document.getElementById('cf-message').value.trim();
  var heardEl=document.getElementById('cf-heard');
  var heard=heardEl?heardEl.value:'';
  var f=e.target;
  var wantsContact=f.querySelector('[name="vaishakh_contact"]');
  var marketing=f.querySelector('[name="marketing_consent"]');
  if(!name||!email)return;
  var btn=f.querySelector('.cf-submit');
  var label=btn.textContent;
  btn.textContent='Sending...';
  btn.disabled=true;
  fetch('https://formsubmit.co/ajax/vaishakh@veritashospitalityadvisors.com',{
    method:'POST',
    headers:{'Content-Type':'application/json','Accept':'application/json'},
    body:JSON.stringify({name:name,email:email,hotel:hotel||'',message:message||'',heard_about_us:heard||'(not given)',
      contact_requested:(wantsContact&&wantsContact.checked)?'yes':'no',marketing_consent:(marketing&&marketing.checked)?'yes':'no',
      _subject:'Website enquiry — '+name,_captcha:'false'})
  }).then(function(r){
    return r.json().then(function(j){return r.ok&&String(j.success)==='true';},function(){return false;});
  },function(){return false;}).then(function(ok){
    if(ok){
      document.getElementById('contactFormWrap').style.display='none';
      document.getElementById('contactSuccess').style.display='block';
    } else {
      btn.disabled=false;
      btn.textContent=label;
      var n=f.querySelector('.cf-error');
      if(!n){n=document.createElement('p');n.className='cf-error';n.setAttribute('role','alert');n.style.cssText='color:#c0392b;margin-top:10px';btn.insertAdjacentElement('afterend',n);}
      n.innerHTML='Sorry, that did not send. Please email <a href="mailto:vaishakh@veritashospitalityadvisors.in">vaishakh@veritashospitalityadvisors.in</a> and it will reach Vaishakh directly.';
    }
  });
}
