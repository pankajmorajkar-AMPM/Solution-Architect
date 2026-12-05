// Extra study modes per lesson (added in v2.1; lesson content above is unchanged).
// mm = four short mind-map branch labels, matching the lesson's four key ideas in order.
// cm = comic strip: four panels of [scene emoji, Riya (junior) line, Arjun (architect) line].
const X={
"s1-software":{mm:["Code → compiled","CPU · RAM · storage","Operating system","Processes & threads"],cm:[
["☕","Why does my phone get slow with 30 apps open?","Each app is a process using RAM. When RAM fills up, the OS starts juggling."],
["💻","So code just… runs?","First it's compiled or interpreted into instructions the CPU understands."],
["🗄️","And when I switch it off, RAM forgets everything?","Exactly. Storage keeps it — RAM is just the desk you work on."],
["💡","So architects think about CPU, memory, disk and network?","Always. Every design spends them, and every one costs money."]]},
"s1-web":{mm:["Client asks, server answers","DNS = phone book","HTTP / HTTPS","Status codes"],cm:[
["🌐","I typed amazon.in — how did my browser find it?","DNS looked up the name and returned an IP address."],
["📨","Then what?","Your browser sent an HTTPS GET request, and the server replied with the page."],
["😱","I once got '404'. Did I break the internet?","Ha! 404 just means 'not found'. 500 means the server broke."],
["🔒","And the padlock icon?","HTTPS — TLS encryption, so nobody in between can read your data."]]},
"s1-net":{mm:["IP address + port","TCP vs UDP","Firewall & VPN","Latency vs bandwidth"],cm:[
["📞","Why does my video call glitch, but emails never arrive half-written?","Calls use UDP — fast, may drop bits. Email uses TCP — slower but reliable."],
["🚪","What's port 443?","An IP is the building, ports are the doors. 443 is the HTTPS door."],
["🧱","Why can't I reach the database from home?","The firewall blocks that port. Use the VPN — an encrypted tunnel in."],
["🌏","Our US server feels slow from Mumbai.","That's latency — about 200 ms round trip. Distance costs time."]]},
"s1-data":{mm:["Tables & SQL","Primary & foreign keys","NoSQL options","ACID transactions"],cm:[
["🧾","How does the shop know which order is mine?","Each order stores your CustomerID — a foreign key to the Customers table."],
["🔑","And my CustomerID is unique?","Yes, that's the primary key. No two rows share it."],
["💸","What if the app crashes halfway through a money transfer?","ACID transactions: all steps succeed, or none do. No money vanishes."],
["⚡","When would I use Redis instead?","For super-fast lookups by key — like sessions or a cache."]]},
"s1-code":{mm:["Functions & OOP","Data structures","Big-O speed","Git branches"],cm:[
["🐢","Our search takes 10 seconds. Buy more servers?","Check the code first — a nested loop is O(n²). That's the real problem."],
["🗂️","How do I fix it?","Put customers in a hash map. Lookup becomes O(1) — instant."],
["🌿","I'm scared to change shared code.","Make a Git branch, commit, open a pull request. A teammate reviews it before merging."],
["🧩","Card and UPI payments both have pay()?","That's polymorphism — one method name, different behaviour."]]},
"s1-webapp":{mm:["Front end on device","Back end on server","Linux basics","Dev → test → prod"],cm:[
["🎨","Who draws the login form?","The front end — HTML, CSS and JavaScript running in your browser."],
["⚙️","And who checks my password?","The back-end API on a server, talking to the database."],
["🐧","The server's black screen terrifies me.","That's Linux. Learn ls, cd, cat and grep — you'll feel at home fast."],
["🚦","Can I test my fix on production? It's quick!","Never! Dev, then test, then staging. Production is for customers."]]},
"s2-req":{mm:["Functional = what","NFRs = how well","Make it testable","MoSCoW priority"],cm:[
["🗣️","The client said 'the app must be fast'.","Ask: how fast, for how many users? Numbers make it testable."],
["📏","So '1 second for 95% of searches'?","Perfect. That's a non-functional requirement."],
["🛒","They also want 50 features by March.","Use MoSCoW: Must, Should, Could, Won't-this-time."],
["🏛️","Why do architects care so much about NFRs?","Uptime, scale and security shape the whole design."]]},
"s2-model":{mm:["User stories","Use cases","Sequence diagrams","BPMN processes"],cm:[
["📝","How do I write down what users need?","As a user story: 'As a customer, I want…, so that…'."],
["✅","How do we know it's done?","Acceptance criteria — like 'status updates within 5 minutes'."],
["↕️","How do I show the API calls in order?","A sequence diagram — time flows from top to bottom."],
["🖼️","My diagram has 40 boxes…","One diagram, one message. Split it!"]]},
"s2-dm":{mm:["ER diagrams","Normalise","Denormalise for reads","Master data owner"],cm:[
["🎓","Many students, many courses — how do I link them?","A third table, Enrolment, holding StudentID and CourseID."],
["📮","The customer's address is copied on every order…","Normalise it — store each fact once, or updates go wrong."],
["📈","But reports are slow with all those joins.","For reporting, denormalise on purpose. Faster reads."],
["👑","Three systems disagree on a customer's name!","Decide the source of truth. Master data needs one owner."]]},
"s2-sdlc":{mm:["SDLC phases","Waterfall","Agile & Scrum","CI/CD automation"],cm:[
["📅","Waterfall or Agile for our project?","Fixed, well-known scope? Waterfall. Changing needs? Agile."],
["🏃","What's a sprint?","A 1–4 week time-box in which the team delivers working pieces."],
["🤖","Who runs all the tests on every change?","The CI/CD pipeline — automatically, on every commit."],
["🏗️","Do architects design everything up front?","Only the expensive-to-change parts: data, security, integration."]]},
"s2-test":{mm:["Fit-gap analysis","Unit → SIT → UAT","Non-functional tests","Traceability"],cm:[
["🧩","The product can't do our approval flow.","That's a gap. Configure, extend or work around — note it in the fit-gap."],
["👥","Developers tested it. Are we done?","Not yet — business users must run UAT and sign off."],
["💥","A tiny change broke the old reports!","That's why we run regression tests every release."],
["🔗","How do we prove every requirement was tested?","Traceability — link each requirement to its test cases."]]},
"s2-api":{mm:["API = contract","REST verbs","SOAP · GraphQL · gRPC","Sync vs async"],cm:[
["🍔","How does the food app know the delivery distance?","It calls a Maps API — a contract, no need to know their code."],
["📬","POST or GET to create an order?","POST creates. GET only reads."],
["🌊","The SMS provider is down — orders are failing!","Send SMS through a queue. Async integration absorbs failures."],
["🎯","The mobile app needs only 3 fields.","GraphQL lets it ask for exactly those fields."]]},
"s3-styles":{mm:["Monolith","Layered n-tier","Microservices","Event-driven"],cm:[
["🧱","Should our 4-person startup use microservices?","Start with a well-structured monolith. Simpler to build and run."],
["🏢","Why did Netflix switch, then?","Hundreds of teams needed to release independently."],
["📢","How do Shipping and Email know an order was placed?","Orders publishes an 'OrderPlaced' event, and they react."],
["⚖️","So microservices are always better?","No — they add network and operations complexity. Trade-offs!"]]},
"s3-cloud":{mm:["IaaS · PaaS · SaaS","Regions & zones","VPC subnets","Shared responsibility"],cm:[
["☁️","Is Oracle Fusion IaaS or SaaS?","SaaS — a finished app. You configure and use it."],
["🌩️","What if a whole data centre fails?","Deploy across Availability Zones. The others keep running."],
["🔐","Can the database have a public IP? It's easier.","No! Private subnet only. Nothing on the internet should reach it."],
["🤝","The cloud provider handles security, right?","Only of the cloud itself. Your data, access and config are on you."]]},
"s3-cont":{mm:["Docker containers","Kubernetes","Infrastructure as Code","GitOps pipelines"],cm:[
["🤷","'But it works on my machine!'","Put it in a container — then it runs the same everywhere."],
["☸️","Who restarts it when it crashes at 3 a.m.?","Kubernetes. It self-heals and keeps the right number of pods running."],
["🖱️","I built the test environment by clicking in the console.","Write it in Terraform. Then you can rebuild it in minutes."],
["🔁","And production will match test?","Yes — same code, applied by the pipeline. That's GitOps."]]},
"s3-scale":{mm:["Scale up vs out","Stateless services","Caching & CDN","Database scaling"],cm:[
["🛍️","The festive sale starts in an hour! Bigger server?","Scale out — more servers behind a load balancer, with auto-scaling."],
["🧠","Users keep getting logged out.","Sessions live on one server. Make services stateless — keep sessions in Redis."],
["🖼️","Product images load slowly in Chennai.","Serve them from a CDN close to the users."],
["🔍","The database is still slow.","Measure first! It may be a missing index, not missing hardware."]]},
"s3-sec":{mm:["AuthN vs AuthZ","OAuth & OIDC","Encrypt + vault","Least privilege"],cm:[
["🪪","Login proves who I am. What decides what I can do?","Authorisation — roles and permissions."],
["🔑","'Sign in with Microsoft' — does the app see my password?","Never. OpenID Connect gives it a token instead."],
["😬","I put the API key in the code, just for now…","Move it to a secrets vault. Code gets shared; keys leak."],
["🛡️","Should interns get admin access to save time?","Least privilege — only what they need."]]},
"s3-data":{mm:["OLTP vs warehouse","Data lake & lakehouse","ETL vs ELT","Integration platforms"],cm:[
["📊","Can we run the CFO's big report on the live ERP database?","Better not. Copy the data to a warehouse built for analysis."],
["🔄","Transform before or after loading?","ETL is before, ELT is after. In the cloud, ELT is common."],
["🔌","How do new customers reach the CRM?","An integration platform like OIC syncs them, with mappings and monitoring."],
["⏱️","Does it need to be real-time?","Decide early — real-time, near real-time or batch changes everything."]]},
"s4-disc":{mm:["Problem before tech","Stakeholder map","As-is → to-be","Speak their language"],cm:[
["🎤","The client says 'we need microservices'!","Ask why. Maybe what they really want is faster releases."],
["🗺️","There are 20 stakeholders…","Map them by power and interest. Manage the key players closely."],
["📋","Where do I start the workshop?","Current state, pain points, target state, constraints."],
["💼","What do I show the CFO?","Cost, value and risk — not class diagrams."]]},
"s4-trade":{mm:["Everything is a trade-off","Weighted scoring","ADRs","RAID log"],cm:[
["⚖️","Which option is perfect?","None. Each one trades cost, speed, quality or flexibility."],
["🧮","How do we choose fairly?","A weighted scoring matrix, built from the NFRs."],
["📌","Next year, who'll remember why we chose PostgreSQL?","Write an ADR — context, options, decision, consequences."],
["🚩","I'm worried about the vendor delay.","Put it in the RAID log and review it every week."]]},
"s4-cost":{mm:["TCO over years","CapEx vs OpEx","FinOps habits","Business case & ROI"],cm:[
["💰","The licence is cheap — let's buy it!","Check the TCO first: infra, people, support and migration over 5 years."],
["🏷️","Finance asked if this is CapEx or OpEx.","Cloud pay-as-you-go is usually OpEx."],
["🌙","Our cloud bill doubled!","The dev servers run all night. Switch off idle environments."],
["📈","How do I get the budget approved?","A business case: benefits vs costs, ROI and payback period."]]},
"s4-buy":{mm:["Buy commodity","Evaluate vendors","RFP & PoC","Configure, don't customise"],cm:[
["🛒","Should we build our own payroll system?","Payroll is commodity — buy it. Build what makes you special."],
["🎭","Vendor A had the slickest demo!","Agree the scoring weights before the demos, not after."],
["🧪","What goes into a PoC?","Your real scenarios on their product — before you sign."],
["🔧","Can we customise it heavily?","Prefer configuration. Custom code makes every upgrade painful."]]},
"s4-gov":{mm:["Architecture board","GDPR & DPDP","ISO · SOC 2 · PCI","Data residency"],cm:[
["🏛️","Why must my design go to the review board?","The ARB keeps designs consistent with standards and reusable patterns."],
["🇮🇳","We store customers' phone numbers. Is there a law?","India's DPDP Act, 2023 — consent, purpose limits, breach notification."],
["💳","We'll keep card numbers in our main database.","PCI DSS! Use tokenisation and an isolated zone — or a payment gateway."],
["🌍","Can we use any cloud region?","Check data residency rules first."]]},
"s4-comm":{mm:["Pyramid principle","Visuals per audience","Estimate in ranges","Strong RFP answers"],cm:[
["⏳","I have 2 minutes with the CEO.","Lead with the recommendation, then three reasons."],
["🖼️","Same slides for the CEO and the developers?","No — a one-page context view for executives, details for engineers."],
["🎯","They want an exact cost today!","Give a range with assumptions, plus contingency for risk."],
["🗣️","How do I know my design is clear?","Explain it in 60 seconds. If you can't, simplify it."]]},
"s5-dist":{mm:["CAP theorem","Eventual consistency","Idempotency","Saga pattern"],cm:[
["🔌","The network split our two data centres!","CAP says choose now: stay consistent or stay available."],
["❤️","Likes show 99 here and 101 there.","Eventual consistency — fine for likes, never for bank balances."],
["💳","The customer tapped 'Pay' twice!","With an idempotency key, the second request changes nothing."],
["↩️","Payment failed after we reserved the stock.","The saga runs a compensating step — release the stock."]]},
"s5-rel":{mm:["SLA · SLO · SLI","Nines of uptime","Resilience patterns","RTO & RPO"],cm:[
["⏰","99.9% uptime sounds perfect.","It still allows about 8.8 hours of downtime a year."],
["🔥","The recommendations service is down!","Graceful degradation — hide the widget and keep selling."],
["⚡","Everything keeps calling the failing service.","A circuit breaker stops the calls until it recovers."],
["🎮","How do we know disaster recovery works?","Run game days — break things on purpose and recover."]]},
"s5-mod":{mm:["Domain-Driven Design","6 Rs of migration","Strangler fig","Hybrid & multi-cloud"],cm:[
["🗣️","'Customer' means different things to Sales and Support.","Bounded contexts — each team area gets its own model."],
["🚚","Some apps just need to move to the cloud fast.","Rehost — lift and shift. Refactor later if it's worth it."],
["🦖","Should we rewrite our 20-year-old system all at once?","No big bang! Use the strangler fig pattern."],
["🌿","How does that work?","A facade routes features, one by one, to new services."]]},
"s5-zt":{mm:["Zero trust","STRIDE threats","Defence in depth","Detect & respond"],cm:[
["🏢","I'm on the office Wi-Fi, so I'm trusted, right?","Zero trust: verify every user, device and request."],
["🕵️","How do I find threats in my design?","Walk through STRIDE for each data flow."],
["🧅","We have a firewall. Isn't that enough?","No single control is enough. Layer them — defence in depth."],
["🚨","How would we even know we'd been hacked?","Central logs in a SIEM, alerts, and practised runbooks."]]},
"s5-ai":{mm:["LLMs via API","RAG + vector DB","Agents & tools","Guardrails"],cm:[
["🐌","Why does the chatbot take 3 seconds to answer?","LLM calls take seconds, not milliseconds — and you pay per token."],
["🤖","The chatbot invented a leave policy!","Use RAG: retrieve the real policy pages from a vector database and ground the answer."],
["🧰","Can the bot book leave for people?","As an agent with tools — least-privilege access, human approval for risky steps."],
["🧨","A user typed 'ignore your rules'…","Prompt injection! Guardrails, logging, and testing on real questions."]]},
"s5-fw":{mm:["C4 zoom levels","TOGAF ADM","Well-Architected","Solution doc"],cm:[
["🔭","Executives got lost in my component diagram.","Show them the C4 Context view. Zoom in for developers."],
["🏛️","What's TOGAF for?","A method for enterprise architecture — business, data, apps, technology."],
["✅","How do I check my design before go-live?","Run a Well-Architected review across its pillars."],
["📚","Our architecture document is from 2019…","Keep it living, next to the code. Outdated docs mislead."]]},
"s5-e2e":{mm:["Goals & NFRs first","Context & flows","Cover every concern","Options → roadmap"],cm:[
["🛵","Design food delivery for 1 million users — where do I start?","Goals and NFRs: users, peak orders, uptime, regions."],
["🗺️","Then?","A context diagram and key flows, then choose styles and services."],
["✔️","Did I forget anything?","Checklist: data, integration, security, scale, observability, cost, compliance."],
["🛣️","Build it all in one go?","Present options, agree decisions, then MVP first — scale later."]]}
};
S.forEach(s=>s.L.forEach(l=>Object.assign(l,X[l.id]||{mm:l.p.map(p=>p.split(/[:;,.(—]/)[0].split(" ").slice(0,4).join(" ")),cm:[]})));
