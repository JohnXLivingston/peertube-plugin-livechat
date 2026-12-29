var relearn_search_index=[{breadcrumb:"Peertube livechat",content:`Zer da livechat osagarria? PeerTube osagarri honen helburua PeerTube bideoetarako txat-sistema bat eskaintzea da.
Lehenespenez, osagarria zure PeerTube instantzian instalatu ondoren, txat-gela bat sortuko da automatikoki zuzeneko igorpen bakoitzerako.
Hurrengo pantaila-argazkian, PeerTube bideo-orri klasiko bat ikus dezakezu, txat-gela bat eskuinean duela (egin klik irudian pantaila osoan ikusteko):
Txat-gela ikusle guztientzat egongo da eskuragarri, baita zure instantzian konturik ez dutenentzat ere. Erabiltzaile “anonimo” horiek ezizen bat aukeratu besterik ez dute egin behar txatean hitz egiten hasi aurretik.
Lehenespenez, txata bideoaren ondoan erakusten da. Baina nabigatzailearen beste fitxa batean ireki dezakezu, haren gaineko botoia erabiliz:
Tip Livechat osagarria demo-orri honekin proba dezakezu.
Instalazioa PeerTubeko administratzaile gisa, osagarri hau zure instantzian konfigura dezakezu administrazio-interfazean dagoen PeerTube osagarri-dendaren bidez, besterik gabe. Bilatu “livechat”, eta egin klik “instalatu” aukeran: hori da dena!
Livechataren gaitasunak Osagarriak eginbide aurreratu asko ditu. Barnean XMPP estandarra erabiltzen duenez, PeerTubeko administratzaileek erabilera aurreratuak baimen ditzakete (XMPP bezeroen bidezko konexioa, txatbotak, beste txat-protokolo batzuetarako zubiak, …). Informazio gehiago dokumentazio honetako dagozkion ataletan.
Federazioa PeerTube fedibertsoaren parte da: PeerTube instantzien sare bat sor dezakezu, haien artean edukia partekatuz.
Osagarri honek federazioa kudea dezake: urruneko instantzia bateko zuzeneko igorpen bat ikustean, zure kontu lokalarekin sartuko zara txat-gelara. Automatikoki konektatuko zara zure uneko ezizenarekin eta abatarrarekin.
Jakina, federazioak funtziona dezan, osagarria bi instantzietan instalatuta egon behar da.
Moderazioa Batzuetan, zure komunitatea pertsona gaiztoengandik babestu behar duzu. Instantziako administratzaile gisa, livechat osagarriaren federazioa ez baimentzea aukera dezakezu. Urruneko aktoreak gaizki portatzen badira, igorleek, moderatzaileek eta administratzaileek erabiltzaileak debekatu edo mututu ditzakete.
Txatbota Osagarri honek txatbot integratu bat dakar. Ikusi haren dokumentazioa informazio gehiagorako.
Beste edozein XMPP txatbot ere konekta dezakezu, XMPP kanpoko osagaiak erabiliz. Horretarako, kanpoko osagaien sarbidea konfiguratu besterik ez duzu egin behar osagarriaren ezarpenetan.
Txataren iraunkortasuna Gela batera sartzean, aurreko mezuak ikusiko dituzu. Baita gelara sartu aurretik bidalitakoak ere.
Portaera hau gelaz gela alda daiteke, eta instantziako administratzaileek gordetzeko iraupen lehenetsia aukera dezakete.
Integratu txata zure zuzeneko igorpenean Zure zuzeneko igorpenerako OBS bezalako softwarea erabiltzen duzunean, txata bideo-igorpenean txerta dezakezu. Hori erabilgarria da, adibidez, errepikapenetarako.
Hurrengo pantaila-argazkian, zuzeneko baten errepikapena ikus dezakezu, txataren edukia bideoaren behealdean txertatuta duela:
Hurrengo pantaila-argazkian, OBS konfigurazio bat ikus dezakezu, txata uneko eszenan iturburu gisa sartuta duela (atzeko planoaren kolorea alda daiteke, eta gardena izan daiteke):
Beste erabilera batzuk Lehenespenez, igorle bakoitzak bere zuzeneko igorpenetarako txata aktibatu/desaktibatu ahal izango du.
Baina instantzia mailan, administratzaileek bideo guztietarako (zuzenekoak eta/edo VOD) txata aktibatzea aukera dezakete.
VOD bideo jakin batzuetarako ere aktiba dezakezu txata. Horrela funtzionatzen du demo orriak: ez da zuzeneko igorpen bat, baina txata berariaz aktibatu dut bideo honetarako.`,description:"Sarrera",tags:[],title:"Sarrera",uri:"/peertube-plugin-livechat/eu/intro/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Instalazio-gida",content:`Osagarria instalatu/eguneratu berri dut, baina ez da ezer gertatzen Osagarria instalatu/eguneratu berri baduzu, baina ez bada ezer gertatzen (txatik ez, ezarpenik ez, ezarpen-orriko botoiek ez dute funtzionatzen, …), saiatu orria birkargatzen.
Diagnostiko-tresna Txatak funtzionatzen ez badu, diagnostiko-tresna bat dago osagarriaren ezarpen-orrietan.
Ireki osagarriaren ezarpenak, eta egin klik “abiarazi diagnostikoa” botoian.
Diagnostiko-orrian erroreren bat badago, orri honetan bila dezakezu konponbide bat, edo ikusi Akatsen jarraipenaren dokumentazio-orria erantzunik aurkitzen ez baduzu.
Txata ez da kargatzen Barneko API deiak Kasu batzuetan (Docker bidezko PeerTube instalazio batzuetan, adibidez), diagnostiko-tresnak errore bat erakusten du “API Prosody -> Peertube is KO” izeneko probarako.
Kasu horretan, saiatu “API deietarako PeerTube URLa” ezarpena aldatzen, http://127.0.0.1:9000 ezarriz (9000 PeerTubek entzuten duen ataka dela suposatuz; galdetu zure instantziako administratzaileei ez badakizu).
Ikusi ezarpen honen laguntza informazio gehiagorako.
Websocket Diagnostiko-tresnetan dena ondo badago, baina txat-leihoa hutsik geratzen bada: Websocket arazo bat izan daiteke. PeerTube 5.0.0 bertsiotik, konfigurazio gehigarri batzuk egin behar dira zerbitzariaren aldean. Egiaztatu instantziako administratzaileekin PeerTube v5.0.0 bertsio-oharretan zerrendatutako aldaketak aplikatzea ahaztu ez dutela.
Websocket arazo bat dela baiezta dezakezu zure nabigatzailearen kontsola irekiz, eta huts egindako Websocket konexioei buruzko errore-erregistroak bilatuz.
Hau berehala konpondu ezin baduzu, Websocket desgai dezakezu osagarriaren ezarpen-orrian “Desgaitu Websocket” desmarkatuz. Kasu horretan, “Ez argitaratu txataren informazioa” ere markatu beharko zenuke, txat-federazioak ez baitu funtzionatuko Websocket gabe.
Berrabiarazi txat-zerbitzaria Info Eginbide hau livechat osagarriaren 15.0.0 bertsioarekin dator. Txata hondatuta dagoela dirudienean, txat-zerbitzaria (Prosody) berrabiaraz dezakezu pluginaren ezarpen-orritik: horretarako botoi bat dago, tresna diagnostikoaren botoiaren azpian bertan.`,description:"Ohiko akats batzuk eta haien konponbideak.",tags:[],title:"Arazoak konpontzea",uri:"/peertube-plugin-livechat/eu/documentation/installation/troubleshooting/index.html"},{breadcrumb:"Peertube livechat",content:` Erabiltzaile-dokumentazioapeertube-plugin-livechat osagarriaren erabiltzaile-dokumentazioa
IkusleentzatNola txateatu igorpenen ikusleek
OBSTxataren edukia OBS erabiliz igortzeko dokumentazioa.
XMPP bezeroakKonektatu txatera XMPP bezero bat erabiliz
IgorleentzatNola konfiguratu txata zure zuzeneko igorpenerako
Oinarri batzukZure zuzeneko igorpenerako txata konfiguratu eta erabiltzeko oinarri batzuk
Kanalaren konfigurazioaPeerTube kanalen txat-gelen konfigurazioa
IragarpenakGelen jabeek eta administratzaileek iragarpen bereziak bidal ditzakete txatean.
Moderazioapeertube-plugin-livechat osagarriaren moderazio-eginbide aurreratuak
BaldintzakKonfiguratu kanalaren txataren baldintzak
Modu motelapeertube-plugin-livechat osagarriaren modu motela
Moderazio-atzerapenapeertube-plugin-livechat osagarriaren moderazio-atzerapena
Emoji pertsonalizatuakpeertube-plugin-livechat osagarriaren emoji pertsonalizatuak
Emoji soilik moduapeertube-plugin-livechat osagarriaren emoji soilik modua
InkestakInkestak sor ditzakezu ikusleei beren iritzia galdetzeko
Zereginak / Egitekoen zerrendakZereginak eta zeregin-zerrendak kudea ditzakezu zure moderazio-taldearekin.
Moderazio-oharrakpeertube-plugin-livechat osagarriaren moderazio-oharrak
TxatbotaTxatbotaren konfigurazioa
Instalazio-gidapeertube-plugin-livechat osagarriaren instalazio-gida
Arazoak konpontzeaOhiko akats batzuk eta haien konponbideak.
Arazo ezagunak: PUZ bateragarritasunaOraingoz, osagarriak x86_64 eta arm64 PUZ arkitekturetan soilik funtzionatzen du zuzenean. Hona hemen beste PUZ arkitektura batzuetarako argibide batzuk.
6.0.0 baino zaharragoa den bertsio batetik eguneratzeaOhar garrantzitsuak bertsio zaharrago batetik eguneratzean.
Administrazio-dokumentazioaPeerTube Livechat osagarriaren administrazioa
EzarpenakPeerTube Livechat osagarriaren ezarpenak
Kanpoko autentifikazioaPeerTube Livechat osagarriaren ezarpenak - Kanpoko autentifikazioa
Prosody mod_firewallProsody zerbitzariaren suebaki-arau aurreratuak
Erabilera aurreratuaEginbide aurreratu batzuk
XMPP bezeroakBaimendu konexioak XMPP bezeroak erabiliz
Matterbridge erabiltzeaMatterbridge erabiltzea beste txat batzuekin zubia egiteko`,description:"Osagarriaren dokumentazioa",tags:[],title:"Dokumentazioa",uri:"/peertube-plugin-livechat/eu/documentation/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa",content:` IkusleentzatNola txateatu igorpenen ikusleek
OBSTxataren edukia OBS erabiliz igortzeko dokumentazioa.
XMPP bezeroakKonektatu txatera XMPP bezero bat erabiliz
IgorleentzatNola konfiguratu txata zure zuzeneko igorpenerako
Oinarri batzukZure zuzeneko igorpenerako txata konfiguratu eta erabiltzeko oinarri batzuk
Kanalaren konfigurazioaPeerTube kanalen txat-gelen konfigurazioa
IragarpenakGelen jabeek eta administratzaileek iragarpen bereziak bidal ditzakete txatean.
Moderazioapeertube-plugin-livechat osagarriaren moderazio-eginbide aurreratuak
BaldintzakKonfiguratu kanalaren txataren baldintzak
Modu motelapeertube-plugin-livechat osagarriaren modu motela
Moderazio-atzerapenapeertube-plugin-livechat osagarriaren moderazio-atzerapena
Emoji pertsonalizatuakpeertube-plugin-livechat osagarriaren emoji pertsonalizatuak
Emoji soilik moduapeertube-plugin-livechat osagarriaren emoji soilik modua
InkestakInkestak sor ditzakezu ikusleei beren iritzia galdetzeko
Zereginak / Egitekoen zerrendakZereginak eta zeregin-zerrendak kudea ditzakezu zure moderazio-taldearekin.
Moderazio-oharrakpeertube-plugin-livechat osagarriaren moderazio-oharrak
TxatbotaTxatbotaren konfigurazioa
Karaktere bereziakBotak automatikoki modera ditzake karaktere berezi gehiegi dituzten mezuak.
Mezu bikoiztuen debekuaBotak automatikoki modera ditzake mezu bikoiztuak.
Debekatutako hitzakBotak automatikoki modera ditzake debekatutako hitzak dituzten mezuak.
TenporizadoreakBotak aldian-aldian mezu batzuk bidal ditzake.
KomandoakBotak hainbat komandori erantzun diezaieke.`,description:"peertube-plugin-livechat osagarriaren erabiltzaile-dokumentazioa",tags:[],title:"Erabiltzaile-dokumentazioa",uri:"/peertube-plugin-livechat/eu/documentation/user/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Administrazio-dokumentazioa",content:`Atal honek osagarriaren ezarpen-orria deskribatzen du.
Kanalaren txataren baldintzak Zure txat-geletara sartzen diren erabiltzaileei erakutsiko zaien “baldintzak” mezu bat konfigura dezakezu.
Eginbide honi buruzko informazio gehiagorako, ikusi kanalaren baldintzei buruzko dokumentazioa.
Info Ezarpen hau aldatzeak txat-zerbitzaria berrabiaraziko du, eta erabiltzaile guztiak deskonektatuta egongo dira denbora laburrez.
Zerrendatu dauden gelak «Zerrendatu gelak» botoia sakatzean, dauden txat-gela guztiak zerrendatuko dira. Ondoren, haiek aurkitu eta moderatu ditzakezu.
Federazioa Ezarpen hauek beste PeerTube instantzia batzuekin eta fedibertsoko beste software batzuekin egiten den federazioari dagozkio.
Ez erakutsi urruneko txatak Ezarpen hau markatuz gero, zure instantziak ez ditu inoiz urruneko bideoetako txatak erakutsiko.
Ez argitaratu txataren informazioa Ezarpen hau markatuz gero, zure instantziak ez du txataren informaziorik argitaratuko fedibertsoan. Urruneko PeerTube instantziek ez dute jakingo zure bideoei lotutako txat-gelak daudenik.
Kontuan hartu: dagoeneko txatak abian bazenituen, baliteke informazioa argitaratuta egotea. Bideoaren hurrengo eguneraketara itxaron beharko duzu informazioa argitaratzeari uzteko. Era berean, ezarpen hau desgaitzen baduzu, bideoak eguneratu arte itxaron beharko duzu informazioa berriz argitaratzeko. Eguneraketa hori gertatzen da, besteak beste, zuzeneko bat berriz hasten edo gelditzen denean.
Kontuan hartu: ezarpen honek ActivityPub protokoloaren bidezko informazio-argitalpenari soilik eragiten dio. Ez du eragotziko urruneko aplikazio batek txatak daudela beste modu batean detektatzea eta haietara konektatzen saiatzea.
Autentifikazioa Desgaitu livechat tokenak Iraupen luzeko autentifikazio-tokenekin arazoren bat baduzu, eginbidea hemen desgai dezakezu.
Kanpoko autentifikazioa Ikusi dokumentazio-orri xehatua:
Kanpoko autentifikazioa
Kanalaren konfigurazio aurreratua Ezarpen hauek kanalaren aukera aurreratuei dagozkie: erabiltzaileek pertsonalizazio batzuk gehitu ahal izango dituzte beren kanaletan, moderazio-bota gaitu, …
Desgaitu kanalaren konfigurazio aurreratua eta txatbota Eginbide honekin arazoren bat baduzu, desgai dezakezu.
Gaitu adierazpen erregularrak txat-gelen debekatutako hitzetarako Eginbide hau gaituz gero, igorleek adierazpen erregularrak erabili ahal izango dituzte txatbota konfiguratzean. Ez zenuke eginbide hau gaitu behar zure erabiltzaileez fidatzen ez bazara (txat-gelak sor ditzaketenez, hau da, zuzeneko igorpenak sor ditzaketenez). Erabiltzaile maltzur batek berariaz landutako adierazpen erregular bat sor dezake, eta botaren zerbitzu-ukapena eragin.
Txataren portaera Gela mota Hemen aukera dezakezu bideo bakoitzerako gela bereizia izatea, edo kanalka taldekatzea.
Ireki txata automatikoki Bideo bat ikustean, txat-koadroa automatikoki irekiko da.
Erakutsi «ireki leiho berrian» botoia Txata leiho berri batean irekitzeko botoi bat egongo da.
Erakutsi «partekatu txataren esteka» botoia Eginbide honek «partekatu txataren esteka» leiho modal bat gaitzen du. Leiho horrekin, txatera sartzeko URLak sor ditzakezu. Txata pertsonaliza daiteke (irakurtzeko soilik modua, uneko gaia erabili, …).
Adibidez, irakurtzeko soilik den URL bat sor dezakezu eta OBSn erabili txata zure zuzeneko igorpenean integratzeko!
Ezarpen honek leiho modal honetara nork sar daitekeen aukeratzeko aukera ematen dizu.
Erabiltzaileek beren zuzenekoetarako txata gai dezakete Markatuta badago, zuzeneko bideo guztiek kontrol-lauki bat izango dute beren propietateetan, txata gaitzeko.
Bideoaren jabeak txatak gaitu ahal izango ditu.
Gaitu txata zuzeneko guztietarako Markatuta badago, txata gaituta egongo da zuzeneko guztietarako.
Gaitu txata zuzenekoak ez diren bideo guztietarako Markatuta badago, txata gaituta egongo da zuzenekoak ez diren bideo guztietarako.
Gaitu txata bideo hauetarako Txata izatea nahi dugun bideoen UUIDak (UUID laburra edo UUIDv4). Zuzenekoak ez diren bideoak izan daitezke. Bat lerro bakoitzeko. Iruzkinak gehi ditzakezu: # karakterearen ondorengo guztia kenduko da, eta lerro hutsak ez dira kontuan hartuko.
Ez gehitu bideo pribaturik, UUIDak interfazera bidaliko baitira.
Ezkutatu txata erabiltzaile anonimoei Markatuta badago, PeerTubeko erabiltzaile anonimoek ez dute txata ikusiko. Eginbide hau esperimentala da oraindik. Gaitzen baduzu, oso gomendagarria da “Ez argitaratu txataren informazioa” ere markatzea. Bestela, hirugarrenen tresna batzuk txata irekitzen saia daitezke, eta portaera ezustekoak izan.
Oharra: oraingoz eginbide honek txata ezkutatu besterik ez du egiten. Etorkizuneko bertsio batean, txata «hasi saioa […]» dioen mezu batekin ordeztuko da. Ikusi v5.7.0 bertsio-oharrak informazio gehiagorako.
Debekatu erabiltzaile anonimoaren IPa txat-gela batetik debekatzen denean Aukera hau gaituz gero, erabiltzaile anonimo bat txat-gela batetik debekatzen den bakoitzean, haren IPa ere debekatuko da txat-zerbitzarian. Kontuz: zure instantzia izen-ematera irekita badago, edozein erabiltzailek tranpa-gela bat sor dezake, erabiltzaileak sartzera gonbidatu eta erabiltzaile anonimo guztien IPak automatikoki debekatu. Debekatutako IPen zerrenda ez da gordetzen; zerbitzaria berrabiaraztean edo osagarriaren ezarpen batzuk aldatzean garbituko da. Debekatutako IPak Prosody zerbitzariaren erregistro-fitxategietan jasotzen dira; beraz, zerbitzariaren administratzaileek kanpoko tresnak (fail2ban, adibidez) erabil ditzakete IPak modu zabalagoan debekatzeko.
Ohar garrantzitsua: Eginbide hau gaitzen baduzu eta PeerTuberen aurrean alderantzizko proxy pertsonalizatu bat erabiltzen baduzu, ziurtatu zure konfigurazioak erabiltzaileen benetako IPak PeerTubera behar bezala birbidaltzen dituela. Bestela, erabiltzaile anonimo guztiak batera blokea ditzake.
Gaiak Abatar-sorta Txateko erabiltzaileentzat erabiliko diren abatar lehenetsiak hainbat sortaren artean aukera ditzakezu.
Sepia (PeerTuberen maskota): David Revoyren PeerTube abatar-sortzailea, CC-By lizentzia
Katuak: David Revoyren katu-abatarren sortzailea, CC-By lizentzia
Txoriak: David Revoyren txori-abatarren sortzailea, CC-By lizentzia
Fenekak (Mobilizonen maskota): David Revoyren fenek/mobilizon abatarren sortzailea, CC-By lizentzia
Abstraktuak: David Revoyren abatar abstraktuen sortzailea, CC-By lizentzia
Sepiaren abatar zaharrak (osagarriaren aurreko bertsioetan zeudenak): David Revoyren lanean oinarritua, AGPL-v3 lizentzia
Aldaketa berehala ikusten ez baduzu, baliteke zure nabigatzailearen cachearen ondorioz izatea. Garbitu zure nabigatzailearen saio-biltegia, edo berrabiarazi.
ConverseJS gaia ConverseJSrako zein gai erabili aukera dezakezu:
PeerTube gaia: gai berezi bat da, PeerTuben integratzeko berariaz egina. ConverseJS gai lehenetsia: ConverseJSren gai lehenetsia da. ConverseJS cyberpunk gaia: ConverseJSk eskaintzen duen gai bat da. Koloreen detekzio automatikoa Saiatu koloreak automatikoki detektatzen erabiltzailearen uneko gaitik.
Ezarpen hau gaituta dagoenean, osagarria txataren gaiari aplikatu beharreko koloreak automatikoki detektatzen saiatzen da.
Zure PeerTube gairen batekin behar bezala ez badabil, aukera hau desgai dezakezu. Akatsaren berri eman dezakezu arazoen jarraipen-sistema ofizialean. Ez ahaztu zein gaik ez duen funtzionatzen zehaztea.
Txataren iframearen style atributua Iframearen style atributuari gehitu beharreko estilo gehigarriak. Adibidea: height:400px;
Txat-zerbitzariaren ezarpen aurreratuak Erabili sistemako Prosody Osagarriak AppImage bat dakar, Prosody XMPP zerbitzaria exekutatzeko erabiltzen dena. AppImage honek ez badu funtzionatzen, zure zerbitzarirako paketatutako Prosody erabil dezakezu. Instalatu prosody paketea, besterik ez.
Ezarpen hau osagarria hautsita dagoenean eta adabaki baten zain dagoenean soilik erabili beharko litzateke.
Desgaitu Websocket PeerTube >= 5.0.0 bertsioarekin, osagarri hau Websocket konexioa erabiltzen saiatzen da txaterako. Erabiltzailearen nabigatzailea edo konexioa bateraezina bada, nabigatzaileak automatikoki BOSH protokoloa erabiliko du. Baina kasu bakanetan, horrek huts egin dezake. Adibidez, PeerTuberen aurrean alderantzizko proxy bat baduzu eta osagarrientzako Websocket konexioak baimentzen ez baditu. Kasu horretan, ezarpen hau marka dezakezu Websocket konexioak desgaitzeko.
Prosody ataka Prosody zerbitzariak erabiliko duen ataka.
Aldatu ataka hori zure zerbitzarian dagoeneko erabiltzen ari bada.
Ataka hau zure suebakian itxi dezakezu, ez baita kanpotik atzituko.
Oharra: hau alda daiteke etorkizun hurbilean, kanpoko konexioak gaitzeko eginbide bat gehitzea aurreikusita baitago.
API deietarako PeerTube URLa Utzi ezarpen hau hutsik zertan ari zaren ez badakizu.
Kasu bakan batzuetan, Prosodyk ezin du PeerTuberen APIa deitu haren URI publikotik. Eremu hau erabil dezakezu Prosody moduluentzako PeerTuberen URIa pertsonalizatzeko (adibidez, «http://localhost:9000» edo «http://127.0.0.1:9000» erabiliz).
Ezarpen hau hutsik uzten bada eta PeerTube >= 5.1 edo berriagoa erabiltzen baduzu, osagarriak zure PeerTube konfigurazio-fitxategiko balioak erabiliko ditu eskaerak zein interfaze eta atakatan egin behar diren asmatzeko.
Azken aukera gisa, zure PeerTuberen URI publikoa erabiliko du. Beraz, API dei guztiak zure Nginx zerbitzaritik pasatuko dira. Horrek huts egin dezake kasu batzuetan: adibidez, Docker edukiontzi batean bazaude, eta ostalari-izen publikoa ez bada IP zuzenera ebazten. Kasu horretan, saiatu “API deietarako PeerTube URLa” ezarpena aldatzen, http://127.0.0.1:9000 ezarriz (9000 PeerTubek entzuten duen ataka dela suposatuz; galdetu zure instantziako administratzaileei ez badakizu).
Gorde gelen edukia lehenespenez Markatuta badago, gelen edukia lehenespenez gordeko da. Gela batera sartzen den edozein erabiltzailek ikusiko du sartu aurretik idatzitakoa.
Kontuan hartu gela jakin baten edukiaren artxibatzea beti gai/desgai daitekeela, haren propietateak editatuz.
Gelen erregistroen iraungitzea Hemen aukera dezakezu zerbitzariak zenbat denboraz gordeko duen txat-gelen edukia. Balioa hau izan daiteke:
60: edukia 60 segundoz gordeko da. 60 edozein zenbaki osorekin ordez dezakezu. 1d: edukia egun 1ez gordeko da. 1 edozein zenbaki osorekin ordez dezakezu. 1w: edukia aste 1ez gordeko da. 1 edozein zenbaki osorekin ordez dezakezu. 1m: edukia hilabete 1ez gordeko da. 1 edozein zenbaki osorekin ordez dezakezu. 1y: edukia urte 1ez gordeko da. 1 edozein zenbaki osorekin ordez dezakezu. never: edukia ez da inoiz iraungiko, eta betiko gordeko da. Gaitu geletara kanpoko XMPP kontuekin konektatzea Aukera hau gaituz gero, geletara konektatu ahal izango da kanpoko XMPP kontuak eta XMPP bezeroak erabiliz.
Kontuz: aukera hau gaitzeak zerbitzariaren eta DNSaren konfigurazio gehigarria eska dezake. Ikusi dokumentazioa: Gaitu kanpoko XMPP kontuen konexioak. Prosodyren zerbitzaritik zerbitzarirako ataka XMPP s2s (zerbitzaritik zerbitzarira) konexioetarako erabiliko den ataka.
5269 ataka estandarra erabili beharko zenuke. Bestela, DNS erregistro berezi bat konfiguratu beharko zenuke.
Zerbitzaritik zerbitzarirako sare-interfazeak Zerbitzaritik zerbitzarirako konexioak entzuteko sare-interfazeak.
Entzun beharreko IPen zerrenda, komaz bereizita (zuriuneak kenduko dira).
«*» erabil dezakezu IPv4 interfaze guztiak entzuteko, eta «::» IPv6 guztietarako.
Adibideak:
*, :: * 127.0.0.1, ::1 172.18.0.42 Ziurtagirien karpeta Eremu hau hutsik badago, osagarriak auto-sinatutako ziurtagiriak sortu eta erabiliko ditu.
Beste ziurtagiri batzuk erabili nahi badituzu, zehaztu hemen Prosodyk haiek aurki ditzakeen karpeta. Oharra: “peertube” erabiltzaileak irakurtzeko sarbidea izan behar du karpeta honetan.
Gaitu bezerotik zerbitzarirako konexioak Baimendu XMPP bezeroei barneko Prosody zerbitzarira konektatzea.
Aukera honek, bakarrik, localhost bezeroen konexioak baino ez ditu baimentzen.
Ezarpen honek XMPP bezeroei barneko Prosody zerbitzarira konektatzeko aukera ematen die. Oraingoz, aukera honek localhost bezeroen konexioak soilik baimentzen ditu.
Adibidez, aukera honi esker Matterbridge instantzia bat (saio-hasiera anonimoa erabil dezakeenean) makina berean zure txata beste zerbitzu batzuekin (Matrix gela bat, adibidez) zubitzeko gai izan daiteke.
Prosodyren bezerotik zerbitzarirako ataka Barneko Prosody zerbitzariaren c2s moduluak erabiliko duen ataka.
XMPP bezeroek ataka hau erabili beharko dute konektatzeko.
Aldatu ataka hori zure zerbitzarian dagoeneko erabiltzen ari bada.
Oraingoz, ataka hau itxita utz dezakezu zure suebakian, ez baita kanpotik atzituko.
Oharra: hau alda daiteke etorkizun hurbilean, kanpoko konexioak gaitzeko eginbide bat gehitzea aurreikusita baitago.
Bezerotik zerbitzarirako sare-interfazeak Bezerotik zerbitzarirako konexioak entzuteko sare-interfazeak.
Ezarpen hau erabiltzaile aurreratuentzat da. Ez aldatu ezarpen hau zer esan nahi duen guztiz ulertzen ez baduzu.
Entzun beharreko IPen zerrenda, komaz bereizita (zuriuneak kenduko dira).
«*» erabil dezakezu IPv4 interfaze guztiak entzuteko, eta «::» IPv6 guztietarako.
Adibideak:
*, :: * 127.0.0.1, ::1 127.0.0.1, ::1, 172.18.0.42 Gaitu Prosodyren kanpoko osagai pertsonalizatuak Ezarpen honek kanpoko XMPP osagaiei zerbitzarira konektatzeko aukera ematen die. Lehenespenez, aukera honek localhost osagaien konexioak soilik baimentzen ditu. “Prosodyren kanpoko osagaien sare-interfazeak” balioa aldatu behar duzu beste sare-interfaze batzuetan entzuteko.
Eginbide hau zubiak edo botak konektatzeko erabil liteke.
Prosodyren kanpoko osagaiei buruzko informazio gehiago hemen.
Gaitu Prosodyren kanpoko osagai pertsonalizatuak Gaitu kanpoko XMPP osagaien erabilera.
Aukera honek, bakarrik, localhost-eko konexioak baino ez ditu baimentzen. Entzuteko interfazeak konfiguratu eta ataka zure suebakian ireki behar duzu urruneko zerbitzarietatik erabilgarri egon dadin.
Eginbide hau, adibidez, bot batzuk txat-geletara konektatzeko erabil daiteke.
Prosodyren kanpoko osagaien ataka XMPP osagaiek Prosody zerbitzarira konektatzeko erabiliko duten ataka.
Aldatu ataka hori zure zerbitzarian dagoeneko erabiltzen ari bada.
Ataka hau itxita utz dezakezu zure suebakian, localhost ez den beste interfazerik baimentzen ez baduzu.
Prosodyren kanpoko osagaien sare-interfazeak Kanpoko osagaien konexioak entzuteko sare-interfazeak.
Entzun beharreko IPen zerrenda, komaz bereizita (zuriuneak kenduko dira).
«*» erabil dezakezu IPv4 interfaze guztiak entzuteko, eta «::» IPv6 guztietarako.
Adibideak:
*, :: * 127.0.0.1, ::1 172.18.0.42 Kanpoko osagaiak Deklaratu beharreko kanpoko osagaiak:
Bat lerro bakoitzeko. Erabili «osagaiaren_izena:osagaiaren_sekretua» formatua (zuriuneak kenduko dira). Iruzkinak gehi ditzakezu: # karakterearen ondorengo guztia kenduko da, eta lerro hutsak ez dira kontuan hartuko. Izenak latin karaktere alfanumerikoak eta puntuak soilik izan ditzake. Izenak karaktere alfanumerikoak soilik baditu, XMPP domeinua gehituko zaio atzizki gisa. Adibidez, «bridge» «bridge.zure_domeinua.tld» bihurtuko da. Domeinu-izen osoa ere zehaztu dezakezu, baina zure DNSa behar bezala konfiguratu behar duzu. Erabili karaktere alfanumerikoak soilik pasaesaldi sekretuan (erabili gutxienez 15 karaktere). Gaitu Prosodyren mod_firewall mod_firewall gai dezakezu zure Prosody zerbitzarian.
Informazio gehiagorako, ikusi dokumentazioa.`,description:"PeerTube Livechat osagarriaren ezarpenak",tags:[],title:"Ezarpenak",uri:"/peertube-plugin-livechat/eu/documentation/admin/settings/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Erabiltzaile-dokumentazioa",content:`Txat-geletara sartzea Txata aktibatuta duen PeerTube bideo bat ikusten ari zarenean, txata bideoaren ondoan ikusiko duzu:
Bi erabilera-kasu apur bat desberdin daude, PeerTube instantzian kontua duzun ala ez kontuan hartuta. Ikusi behean informazio gehiagorako.
PeerTube konturik ez baduzu Warning Eginbide hau instantziako administratzaileek desgai dezakete.
Bideoa ikusten ari zaren PeerTube instantzian saioa hasita ez baduzu, automatikoki sartuko zara txatera. Ausazko ezizen bat esleituko zaizu (“Anonymous 12345” bezalako zerbait).
Txat-gelan hitz egin ahal izan aurretik, ezizen bat idatzi behar duzu leihoaren behealdeko eremuan.
Hasi saioa kanpoko autentifikazio-hornitzaile bat erabiliz Warning Eginbide hau instantziako administratzaileek desgai dezakete.
PeerTube instantziak kanpoko autentifikazio-hornitzaileak konfigura ditzake (Mastodon kontuak, Google kontuak, …). Kasu horretan, “Hasi saioa kanpoko kontu batekin” botoi bat ikusiko duzu, elkarrizketa-koadro modal bat irekiko duena. Elkarrizketa-koadro horretan, urruneko kontu bat erabiliz konektatzeko botoi batzuk egongo dira.
Urruneko kontuan saioa hasi eta sarbidea eman ondoren, zure ezizena eta abatarra (eskuragarri badaude) automatikoki eskuratuko dira. Ez da beste daturik gordeko. Datu hauek automatikoki ezabatuko dira txatetik irten eta zenbait ordura.
PeerTube kontu bat baduzu Zure PeerTube kontuarekin konektatuta bazaude, automatikoki sartuko zara gelara, zure PeerTube ezizena eta abatarra erabiliz.
Tip Konturik ez duzun instantzia bateko zuzeneko bat ikusten ari bazara, baina beste instantzia batean kontua baduzu: livechat osagarria bi instantzietan instalatuta badago, zure kontua erabiliz sar zaitezke txatera. Horretarako, ireki bideoa zure instantzian (adibidez, bideoaren URLa kopiatu eta itsats dezakezu zure instantziako bilaketa-eremuan).
Beste PeerTube instantzia batean PeerTube kontua baduzu Info Eginbide hau livechat osagarriaren 9.0.0 bertsioarekin dator. PeerTube kontu bat baduzu, baina ez uneko instantzian, “Hasi saioa kanpoko kontu batekin” botoi bat dago. Botoi honek elkarrizketa-koadro bat irekiko du, zure PeerTube instantziaren URLa idazteko. Idatzi ondoren, livechat osagarria urruneko instantzian erabilgarri dagoen eta bideoa erabilgarri dagoen egiaztatuko du. Hala bada, urruneko instantziako bideora birbideratuko zaitu.
Txateatzea Mezuak bidaltzeko, idatzi pantailaren behealdeko “mezua” eremuan, besterik gabe. Teklatuko sartu tekla sakatuz bidal ditzakezu, edo “bidali” botoian klik eginez.
Zure mezuetan lerro-jauziak gehitu nahi badituzu, “shift+enter” tekla-konbinazioa erabil dezakezu.
Emojiak gehi ditzakezu zure mezuetan. Adibidez, emojien menua erabil dezakezu, edo zuzenean idatzi emojien lasterbideak, :smiley: adibidez.
Beste parte-hartzaile batzuk aipa ditzakezu. Horretarako, idatzi ezizenaren lehen letrak, eta sakatu tabuladore tekla. @ ere idatz dezakezu: menua zuzenean irekiko da. Parte-hartzaileen zerrendako ezizen batean klik egin dezakezu mezu-eremuan txertatzeko.
Parte-hartzaileen zerrenda Parte-hartzaileen zerrenda ikusteko, ireki eskuineko menua, besterik gabe:
Parte-hartzaile batzuek eskubide bereziak dituztela ikus dezakezu (moderatzailea, jabea, …).
Txataren goitibeherako menua Txataren goialdean goitibeherako menu bat dago, eginbide aurreratu batzuekin. Bereziki erabilgarria da moderazio-eginbideetarako. Eskuragarri dauden eginbideak zure sarbide-mailaren araberakoak dira.
Pantaila osoan irekitzea Txataren goialdean, txata pantaila osoan irekitzeko botoi bat dago. Horrek nabigatzailearen fitxa berri bat irekiko du eduki honekin:
Errazagoa izan daiteke nabigatzaileko fitxa oso bat erabiliz txateatzea.
Ezizena aldatzea Zure ezizena alda dezakezu mezu-eremuan /nick your_new_nickname idatziz.
Zure ezizena txataren menua erabiliz ere alda dezakezu.`,description:"Nola txateatu igorpenen ikusleek",tags:[],title:"Ikusleentzat",uri:"/peertube-plugin-livechat/eu/documentation/user/viewers/index.html"},{breadcrumb:"Peertube livechat > Lagundu",content:` Tip Jokabide-kode hau Contributor Covenant kodearen 2.1 bertsiotik egokitua da, helbide honetan eskuragarri: https://www.contributor-covenant.org/version/2/1/code_of_conduct.html. Itzulpenak helbide honetan daude: https://www.contributor-covenant.org/translations. Portaera iraingarri, jazarle edo bestela onartezinen berri eman dakieke aplikatzeaz arduratzen diren komunitateko arduradunei, git.[at].john-livingston.fr helbidera idatziz.
Our Pledge We as members, contributors, and leaders pledge to make participation in our community a harassment-free experience for everyone, regardless of age, body size, visible or invisible disability, ethnicity, sex characteristics, gender identity and expression, level of experience, education, socio-economic status, nationality, personal appearance, race, caste, color, religion, or sexual identity and orientation.
We pledge to act and interact in ways that contribute to an open, welcoming, diverse, inclusive, and healthy community.
Our Standards Examples of behavior that contributes to a positive environment for our community include:
Demonstrating empathy and kindness toward other people Being respectful of differing opinions, viewpoints, and experiences Giving and gracefully accepting constructive feedback Accepting responsibility and apologizing to those affected by our mistakes, and learning from the experience Focusing on what is best not just for us as individuals, but for the overall community Examples of unacceptable behavior include:
The use of sexualized language or imagery, and sexual attention or advances of any kind Trolling, insulting or derogatory comments, and personal or political attacks Public or private harassment Publishing others’ private information, such as a physical or email address, without their explicit permission Other conduct which could reasonably be considered inappropriate in a professional setting Enforcement Responsibilities Community leaders are responsible for clarifying and enforcing our standards of acceptable behavior and will take appropriate and fair corrective action in response to any behavior that they deem inappropriate, threatening, offensive, or harmful.
Community leaders have the right and responsibility to remove, edit, or reject comments, commits, code, wiki edits, issues, and other contributions that are not aligned to this Code of Conduct, and will communicate reasons for moderation decisions when appropriate.
Scope This Code of Conduct applies within all community spaces, and also applies when an individual is officially representing the community in public spaces. Examples of representing our community include using an official e-mail address, posting via an official social media account, or acting as an appointed representative at an online or offline event.
Enforcement Instances of abusive, harassing, or otherwise unacceptable behavior may be reported to the community leaders responsible for enforcement by mail at git.[at].john-livingston.fr. All complaints will be reviewed and investigated promptly and fairly.
All community leaders are obligated to respect the privacy and security of the reporter of any incident.
Enforcement Guidelines Community leaders will follow these Community Impact Guidelines in determining the consequences for any action they deem in violation of this Code of Conduct:
1. Correction Community Impact: Use of inappropriate language or other behavior deemed unprofessional or unwelcome in the community.
Consequence: A private, written warning from community leaders, providing clarity around the nature of the violation and an explanation of why the behavior was inappropriate. A public apology may be requested.
2. Warning Community Impact: A violation through a single incident or series of actions.
Consequence: A warning with consequences for continued behavior. No interaction with the people involved, including unsolicited interaction with those enforcing the Code of Conduct, for a specified period of time. This includes avoiding interactions in community spaces as well as external channels like social media. Violating these terms may lead to a temporary or permanent ban.
3. Temporary Ban Community Impact: A serious violation of community standards, including sustained inappropriate behavior.
Consequence: A temporary ban from any sort of interaction or public communication with the community for a specified period of time. No public or private interaction with the people involved, including unsolicited interaction with those enforcing the Code of Conduct, is allowed during this period. Violating these terms may lead to a permanent ban.
4. Permanent Ban Community Impact: Demonstrating a pattern of violation of community standards, including sustained inappropriate behavior, harassment of an individual, or aggression toward or disparagement of classes of individuals.
Consequence: A permanent ban from any sort of public interaction within the community.
Attribution This Code of Conduct is adapted from the Contributor Covenant, version 2.1, available at https://www.contributor-covenant.org/version/2/1/code_of_conduct.html.
Community Impact Guidelines were inspired by Mozilla’s code of conduct enforcement ladder.
For answers to common questions about this code of conduct, see the FAQ at https://www.contributor-covenant.org/faq. Translations are available at https://www.contributor-covenant.org/translations.`,description:"Contributor Covenant jokabide-kodea",tags:[],title:"Jokabide-kodea",uri:"/peertube-plugin-livechat/eu/contributing/codeofconduct/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Erabiltzaile-dokumentazioa > Igorleentzat > Txatbota",content:`Debekatu karaktere bereziak Info Eginbide hau livechat osagarriaren 12.0.0 bertsioarekin dator. Konfigurazioa Aukera hau gaituz gero, moderazio-botak automatikoki ezabatuko ditu X karaktere berezi baino gehiago dituzten mezuak. Karaktere bereziak kategoria hauetako batean sartzen ez direnak dira: letrak, zenbakiak, puntuazio-ikurrak, moneta-ikurrak, emojiak.
Tolerantzia Mezu batean ezabatu gabe onartu beharreko karaktere berezien kopurua.
Arrazoia Ezabatutako mezuen ondoan erakutsi beharreko arrazoia
Moderatu moderatzaileen mezuak ere Lehenespenez, eginbide honek ez die eragingo moderatzaileen mezuei. Aukera hau markatuz gero, moderatzaileen mezuak ere ezabatuko dira.`,description:"Botak automatikoki modera ditzake karaktere berezi gehiegi dituzten mezuak.",tags:[],title:"Karaktere bereziak",uri:"/peertube-plugin-livechat/eu/documentation/user/streamers/bot/special_chars/index.html"},{breadcrumb:"Peertube livechat > Technical documentation",content:`This page describes the different source code folders and their content.
build files Files in the root dir that begins with build- are files used to build the plugin. See the package.json file for more information.
assets assets/images The assets/images folder contains all icons files used by the plugin.
There is also the assets/images/avatars folders, which contains avatars used for anonymous chat users. These files are used to generate multiple avatars (see the build-avatars.js script for more information).
assets/images/avatars/legacy contains legacy avatar set (livechat versions until 8.1.0 included) assets/images/avatars/sepia contains new sepia avatar set, based on the work of David Revoy (see copyright informations) assets/images/avatars/cat contains new cats avatar set, based on the work of David Revoy (see copyright informations) assets/images/avatars/bird contains new birds avatar set, based on the work of David Revoy (see copyright informations) assets/images/avatars/fenec contains new fenecs avatar set, based on the work of David Revoy (see copyright informations) assets/images/avatars/abstract contains new abstract avatar set, based on the work of David Revoy (see copyright informations) assets/styles The assets/styles folder contains the livechat plugin SCSS source files.
build The build folder is not part of the source code, but is used to put some files during the build process.
For example, build-conversejs.js use the folder build/conversejs to build a customized ConverseJS version.
client The client folder contains the front-end source code.
Files like client/common-client-plugin.ts, admin-plugin-client-plugin.ts, … are the base files that are loaded by Peertube for different “scopes” (common, videowatch, …). Please refer to the Peertube plugin documentation for more information.
conversejs The conversejs folder contains code relative to the use of ConverseJS.
conversejs/custom The conversejs/custom folder contains some files that are used to customize ConverseJS. See the build-conversejs.sh script for more information.
dist The dist folder is where goes all files created during the build process. It is not part of the source code.
documentation The folder documentation is deprecated. We only keep files in this folder to avoid dead links (links to these files were shared on many websites or social media posts).
The source code for the new documentation is in support/documentation/content/en, and is used to generate the documentation web site.
languages The folder languages contains the languages files. These files are translated using Weblate).
prosody-modules The prosody-modules folder contains some modules used by Prosody.
Some of them are “officials” plugins, others are specific to this plugin.
server The server folder contains the backend source code.
shared The shared folder contains comme code that will be used both on frontend and backend.
support/documentation The support/documentation contains the documentation source code.
vendor The vendor folder is not part of the source code. It is used during the build process to download some external source code.`,description:"Source code organization",tags:[],title:"Source code",uri:"/peertube-plugin-livechat/eu/technical/sourcecode/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Erabiltzaile-dokumentazioa > Igorleentzat > Txatbota",content:`Mezu bikoiztuen debekua Info Eginbide hau livechat osagarriaren 12.0.0 bertsioarekin dator. Konfigurazioa Aukera hau gaituz gero, moderazio-botak automatikoki moderatuko ditu mezu bikoiztuak. Hau da, erabiltzaile batek mezu bera bi aldiz bidaltzen badu X segundoren barruan, bigarren mezua ezabatuko da.
Denbora-tartea Erabiltzaile batek mezu bera berriz bidali ezin duen denbora-tartea, segundotan.
Arrazoia Ezabatutako mezuen ondoan erakutsi beharreko arrazoia
Moderatu moderatzaileen mezuak ere Lehenespenez, eginbide honek ez die eragingo moderatzaileen mezuei. Aukera hau markatuz gero, moderatzaileen mezuak ere ezabatuko dira.`,description:"Botak automatikoki modera ditzake mezu bikoiztuak.",tags:[],title:"Mezu bikoiztuen debekua",uri:"/peertube-plugin-livechat/eu/documentation/user/streamers/bot/no_duplicate/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Administrazio-dokumentazioa",content:`Zure PeerTube instantzian konektatuta ez dauden erabiltzaileak “kontu anonimoak” erabiliz sartzen dira txatera (ezizen bat libreki aukera dezakete, eta ausazko abatar bat esleituko zaie).
Kanpoko autentifikazio-metodo batzuk gai ditzakezu, erabiltzaileek txat-kontuak sor ditzaten. Kasu horretan, haien ezizena eta abatarra automatikoki hasieratuko dira urruneko kontuaren informazioarekin.
“Kanpoko kontuko erabiltzaile” horiek errazago moderatuko dira kontu anonimoak baino.
Horri esker, erabiltzaileak txatera sar daitezke PeerTube konturik sortu gabe (adibidez, zure instantziak izen-ematea itxita badu, edo kontuaren onarpenaren zain egon gabe).
Orri honek eskuragarri dauden autentifikazio-metodoak deskribatuko ditu.
Erabiltzaile-dokumentaziorako, ikusi erabiltzaile-dokumentazioa
OpenID Connect Warning Eginbide hau esperimentala da oraindik. Eginbide hau osagarriaren >= 9.0.0 bertsioarekin dago erabilgarri.
OpenID Connect protokoloarekin bateragarria den kanpoko hornitzaile bat konfigura dezakezu.
Horrela, adibidez, zure webgunea erabil dezakezu saio-hasiera bakarrerako (SSO).
CMS software ezagunek (Wordpress, …) OpenID Connect inplementatzen duten pluginak eskaintzen dituzte.
Eginbide hau gaitzeko, lehenik bezero bat sortu behar duzu zure hornitzailearen aldean (ikusi OpenID Connect gaitzeko dagokion dokumentazioa). Ondoren, joan osagarriaren ezarpenetara, eta gaitu “Erabili OpenID Connect hornitzaile bat”.
Oharra: hornitzailearen aldean baimendutako birbideratze-URLak mugatu nahi badituzu (segurtasun-praktika onena), osagarriak baimendu beharreko URLa erakutsiko dizu. Kopiatu zure OpenID Connect aplikazioaren konfigurazioan, besterik ez.
Orain ezarpen batzuk bete beharko dituzu.
Konexio-botoiaren etiketa Etiketa hau erabiltzaileei erakutsiko zaie, OIDC hornitzaile honekin autentifikatzeko botoiaren etiketa gisa.
Hau da hurrengo pantaila-argazkiko botoiaren etiketa:
Oraingoz, ezin da etiketa hau lokalizatu.
Aurkikuntza-URLa Zure OpenID Connect hornitzaileak aurkikuntza-URLa inplementatu behar du. Ezarri hemen aurkikuntza-URLa, https://example.com/.well-known/openid-configuration bezalako zerbait izan beharko lukeena.
Oharra: zure hornitzaileak /.well-known/openid-configuration bide estandarra erabiltzen badu, ken dezakezu. Adibidez, https://accounts.google.com erabiliz gero funtzionatuko du.
Bezeroaren IDa Zure aplikazioaren bezero-IDa.
Bezeroaren sekretua Zure aplikazioaren bezero-sekretua.
Google, Facebook, … Horrez gain, OpenID Connect hornitzaile “estandar” bat edo gehiago ere konfigura ditzakezu (Google, Facebook, …).
Hornitzaile hauetarako, aurkikuntza-URLa eta botoiaren etiketa aurrez ezarrita daude. OAuth2 aplikazio bat sortu besterik ez duzu egin behar hornitzailearen aldean, eta bezero-IDa eta bezero-sekretua konfiguratu.
Erabilgarri ez dagoen hornitzaile estandarren bat bururatzen bazaizu, inplementatzeko eska dezakezu arazo-txosten berri bat irekiz.
Arazoak konpontzea Botoia ez bazaie azken erabiltzaileei agertzen, baliteke konfigurazio-arazoren bat egotea. Diagnostiko-tresna erabil dezakezu informazio gehiago lortzeko.
Oharra: zure PeerTube kontuan konektatuta bazaude, botoia ez da inoiz agertuko. Beraz, erabili nabigatzailearen leiho pribatu bat probatzeko.
Botoia agertzen bada baina ez badabil, begiratu zure PeerTube erregistroak. Baliteke urruneko zerbitzuak esparru edo atributu-izen estandarrak ez erabiltzea.
Gehiago etortzeko Etorkizunean beste autentifikazio-metodo batzuk inplementatuko dira.`,description:"PeerTube Livechat osagarriaren ezarpenak - Kanpoko autentifikazioa",tags:[],title:"Kanpoko autentifikazioa",uri:"/peertube-plugin-livechat/eu/documentation/admin/external_auth/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Instalazio-gida",content:`Osagarrian sartutako Prosody AppImageak x86_64 eta arm64 PUZetan soilik funtzionatuko du. Ez da bateragarria beste PUZ arkitektura batzuekin.
Osagarria erabiltzeko, Prosody eskuz instalatu beharko duzu zure zerbitzarian (ikusi behean).
Oharra: osagarriak Prosody >= 0.12.0 behar du. Bertsio zaharrago bat erabiltzen baduzu, txat-federazioa hautsita egon daiteke, eta ezusteko portaera batzuk izan ditzake.
Hori egin ondoren, Use system Prosody markatu behar duzu osagarriaren ezarpenetan.
Docker gabeko PeerTube instalazioan Instalazio estandarrean, zure Linux banaketarako prosody pakete ofiziala instalatu besterik ez duzu egin behar.
Adibidez, Debian/Ubuntun:
sudo apt install prosodyOndoren, Prosody instalatzean automatikoki abiarazten den zerbitzua desgai dezakezu (osagarriak Prosody prozesu bat abiaraziko du; ez da beharrezkoa zerbitzua exekutatzea). Adibidez, Debian/Ubuntun (eta Systemd-n oinarritutako beste Linux banaketa batzuetan):
sudo systemctl disable prosody && sudo systemctl stop prosodyKontuz: ez desgaitu Prosody zure zerbitzariko beste zerbitzu baterako erabiltzen bada, Jitsirako adibidez.
Docker Prosody PeerTuberen edukiontzi berean duen PeerTube irudi bat sortu beharko duzu. Badakit hori ez dela Dockerrekin egiteko modu estandarra, baina kontuan izan aldi baterako konponbidea dela.
Horrelako irudi bat sortu eta erabiltzeko, ikusi Dockerren dokumentazioa. Irudia sortzeko Docker fitxategiak hau izan beharko luke:
FROM chocobozzz/peertube:production-bullseye RUN apt -y update && apt install -y prosody && apt -y cleanYunohost metronome (Yunohostek eskaintzen duen XMPP zerbitzaria) desgaitu eta prosody instalatu behar duzu.
Hori dagoeneko egiten du Yunohosten PeerTube aplikazioak, osagarriak v6.0.0 bertsioaren aurretik behar baitzuen.
Baina baliteke etorkizun hurbilean kentzea (metodo honen eragozpenak saihesteko). Yunohost taldearekin eztabaidatu behar dut, eragozpenak gutxitzeko eta bateragarritasuna ahalik eta handiena izateko zer egin dezakegun erabakitzeko.`,description:"Oraingoz, osagarriak x86_64 eta arm64 PUZ arkitekturetan soilik funtzionatzen du zuzenean. Hona hemen beste PUZ arkitektura batzuetarako argibide batzuk.",tags:[],title:"Arazo ezagunak: PUZ bateragarritasuna",uri:"/peertube-plugin-livechat/eu/documentation/installation/cpu_compatibility/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Erabiltzaile-dokumentazioa > Igorleentzat > Txatbota",content:`Botak automatikoki moderatuko dituen hitz batzuk konfigura ditzakezu (hitz horiek dituzten mezuak berehala ezabatuko dira). Aukerako arrazoi bat ere gehi dezakezu, ezabatutako mezuen lekuan erakutsiko dena. Dokumentazioaren orrian hainbat adibide daude.
“Debekatutako hitzak edo esapideak” lerro bat baino gehiago bete ditzakezu. Erabiltzaile batek konfiguratutako irizpideekin bat datorren mezu bat bidaltzen duenean, mezua automatikoki ezabatuko da.
Debekatutako hitzak edo esapideak Hemen hainbat hitz, hitz-talde edo “adierazpen erregular” konfigura ditzakezu.
Erabiltzaile batek mezu bat bidaltzen duen bakoitzean, hitz hauek probatuko dira. Mezuak horietako bat badu, mezua ezabatu egingo da.
Adibidez, eremu hau irain-hitzen zerrenda batekin bete dezakezu.
Adibide batzuk izateko, ikusi debekatutako hitzen iradokizun hauek.
Hitz-zerrenda erabilgarriak badituzu, ongi etorria zara iradokizun-orri honetan laguntzera. Livechat iturburu-kodearen support/forbidden_words karpetan daude. Ikusi ekarpen-gida informazio gehiagorako.
Tip Hitz hauek ez dute maiuskula/minuskula bereizten.
Tip Moderazio-atzerapen labur bat (segundo 1, adibidez) moderazio-botarekin konbina dezakezu, irain-hitzak dituzten mezuak moderatzaile ez den inork ikusi aurretik ezabatzeko.
Warning Eginbide hau esperimentala da oraindik. Baliteke arazoak egotea latinoak ez diren alfabetoekin. Arazo-txosten bat ireki dezakezu zure arazoen berri emateko.
Hartu adierazpen erregular gisa Warning Eginbide hau instantziako administratzaileek desgai dezakete.
Aukera hau markatuz gero, “Debekatutako hitzak edo esapideak” eremuko lerro bakoitza adierazpen erregular gisa hartuko da.
Moderatu moderatzaileen mezuak ere Lehenespenez, eginbide honek ez die eragingo moderatzaileen mezuei. Aukera hau markatuz gero, moderatzaileen mezuak ere ezabatuko dira.
Arrazoia Ezabatutako mezuen ondoan erakutsi beharreko arrazoia
Iruzkinak Arau honi buruzko iruzkin batzuk gehi ditzakezu hemen, nola eta zergatik sortu zenuen gogoratzeko. Iruzkin hauek orientagarriak dira soilik, eta ez dute eraginik botaren portaeran.`,description:"Botak automatikoki modera ditzake debekatutako hitzak dituzten mezuak.",tags:[],title:"Debekatutako hitzak",uri:"/peertube-plugin-livechat/eu/documentation/user/streamers/bot/forbidden_words/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa",content:` Info Bertsio nagusi batera eguneratu aurretik, irakurri bertsio-oharrak eta aldaketa hausleen zerrenda: CHANGELOG.
Tip Osagarria instalatzeko edo eguneratzeko, erabili PeerTuberen web bidezko administrazio-interfazea, besterik ez.
Hona hemen beste argibide zehatzago batzuk:
Arazoak konpontzeaOhiko akats batzuk eta haien konponbideak.
Arazo ezagunak: PUZ bateragarritasunaOraingoz, osagarriak x86_64 eta arm64 PUZ arkitekturetan soilik funtzionatzen du zuzenean. Hona hemen beste PUZ arkitektura batzuetarako argibide batzuk.
6.0.0 baino zaharragoa den bertsio batetik eguneratzeaOhar garrantzitsuak bertsio zaharrago batetik eguneratzean.`,description:"peertube-plugin-livechat osagarriaren instalazio-gida",tags:[],title:"Instalazio-gida",uri:"/peertube-plugin-livechat/eu/documentation/installation/index.html"},{breadcrumb:"Peertube livechat > Lagundu",content:`Osagarri honen itzulpenean lagun dezakezu. Itzulpenak Weblate softwarearekin kudeatzen dira, Framasoften Weblate instantzia erabiliz.
Warning Ez aldatu inoiz zuzenean languages karpetako fitxategiak; gatazkak sor ditzake.
Nola egin Sortu kontu bat: https://weblate.framasoft.org/accounts/register/ Baliozkotu zure helbide elektronikoa eta jarraitu bidalitako esteka Sortu zure pasahitza eta konfiguratu zure kontua Joan osagarriaren proiektu-orrira: https://weblate.framasoft.org/projects/peertube-livechat/peertube-plugin-livechat/ Aukeratu itzuli nahi duzun hizkuntza Itzuli falta diren esaldiak, edo zuzendu oker iruditzen zaizkizunak. Warning Baliteke kate «oso tekniko» batzuk egotea. Haien esanahiaz edo zure itzulpenaz % 100 ziur ez bazaude, hobe da ez itzultzea; horrela, ingelesez agertuko dira.
ConverseJSren itzulpenak Osagarri honek ConverseJS erabiltzen du txataren front-endarako. ConverseJSk bere itzulpenak ditu, bere Weblate instantzian. Kode-biltegian zuzenean ere itzul dezakezu. Informazio gehiagorako, ikusi ConverseJSren itzulpenen dokumentazioa.
Gehitu hizkuntza berri bat Hizkuntzaren bat falta dela uste baduzu, egiaztatu lehenik PeerTuben kudeatzen den. Hala bada, arazo-txosten bat ireki dezakezu eskatzeko.
Kate berriak gehitu / itzulpenak kodean erabili Eginbide berrietan ari bazara eta kate berriak behar badituzu, zuzenean Weblaten sor ditzakezu. Ingelesezko bertsioa derrigorrezkoa da. Hasi harekin.
Kate bakoitza gako bati lotuta dago (adibidez, use_chat). Aukeratu gako esplizitu bat ingelesez, letra xehez.
Kate berriak Weblateko batzea itxaron gabe probatu behar badituzu, languages/*.yml fitxategiak alda ditzakezu, baina saihestu aldaketa horien commita egitea (gatazka-arriskuak murrizteko).
Erabili itzulpenak front-end kodean Front-endean kate bat erabili aurretik, konstante berri bat deklaratu behar duzu client/@types/global.d.ts fitxategian. Konstantearen izenak:
“LOC_” aurrizkiarekin hasi behar du katearen gakoa erabili behar du, letra larriz haren mota deklaratu besterik ez duzu egin behar, ez haren balioa Adibidez, “use_chat” erabiltzeko, hau deklaratu behar duzu:
declare const LOC_USE_CHAT: stringbuild-client.js scriptak client/@types/global.d.ts irakurriko du, horrelako konstanteak bilatu, eta haien balioak hizkuntza-fitxategietatik kargatuko ditu.
Orain, peertubeHelpers.translate(LOC_USE_CHAT) dei dezakezu zure kodean, besterik gabe.
Erabili itzulpenak back-end kodean Teorian, backend kodean lokalizazioa behar duzun zati bakarrak ezarpenen deklarazioa eta datu estandarizatuak dira (ActivityPub, RSS, …). Hemen, ingelesezko kateak lortu behar ditugu itzulpen-gakotik.
Oharra: ez zenuke inoiz behar beste hizkuntza bateko itzulpenik backend kodetik. Lokalizazioa front-endean egin behar da.
lib/loc.ts modulu bat dago, loc() funtzio bat eskaintzen duena. Pasatu gakoa ingelesezko katea lortzeko: loc('diagnostic')'.
Dokumentazioaren itzulpena Dokumentazioaren itzulpena dagokion Weblate osagaiaren bidez egiten da.
“Hugo kode labur” berezi bat dago aplikazioaren kate bat erakusteko. Demagun “open_chat_new_window” botoiaren izena erakutsi nahi duzula; hau erabil dezakezu dokumentazioaren markdown fitxategian:
{{% livechat_label open_chat_new_window %}}Orri oso bat itzul ez dadin ere eragotz dezakezu, Yaml Front Matter atalean livechatnotranslation: true gehituz:
--- title: "Third party" description: "Displaying the livechat with 3rd party software." weight: 20 chapter: false livechatnotranslation: true ---Ez itzuli inoiz katerik livechat.en.pot fitxategian; ez litzateke kontuan hartuko. Horren ordez, editatu zuzenean markdown fitxategiak.
Kate batek esteka bat badu, itzulitako hizkuntzako esteka zuzenarekin ordez dezakezu. Adibidez, dokumentazio honetarako esteka batean, hizkuntza-kodea gehi dezakezu URLan.
Kate batzuk kode-blokeak dira. Ez itzuli kodea. Baina iruzkinak edo parametroak itzul ditzakezu, egokia bada.
Ziur ez bazaude, ez itzuli, eta galdetu zer egin.
Dokumentazioaren itzulpenak kudeatzeko erabiltzen dudan tresnak portaera arraroak izan ditzake. Lehendik dauden beste esaldi batzuen antzeko esaldiak gehitzen ditudanean, batzuetan lehendik dauden itzulpenak kopiatzen ditu. Beraz, “egiaztatzeko” markatutako itzulpenak dituzunean, ziurtatu ingelesezkoarekin zerikusirik ez duen katerik kopiatu ez duela baliozkotu aurretik.
Kate baten testuinguruaz ziur ez bazaude, katearen kokapena begira dezakezu Weblateko eskuineko panelean, eta dagokion dokumentazio-orria ireki. Adibidez, support/documentation/content/en/documentation/user/streamers.md fitxategian dagoen kate baterako, dagokion URLa https://livingston.frama.io/peertube-plugin-livechat/documentation/user/streamers/ da.
Gomendio orokorrak Erabili hizkera inklusiboa, eta errespetatu jokabide-kodea.`,description:"Itzuli osagarria",tags:[],title:"Itzuli",uri:"/peertube-plugin-livechat/eu/contributing/translate/index.html"},{breadcrumb:"Peertube livechat > Technical documentation",content:` Warning This page describes experimental features. These features are available with the plugin version >= 7.2.0.
Sarrera Peertube is part of the Fediverse. So Peertube video can be watched from other Peertube instances, and from various other softwares:
from a Mastodon (or other fediverse application) instance, from a mobile app (Fedilab, Tusky, …), from desktop fediverse app, … This livechat plugin is using well known standards, so it is possible to join chat rooms even when not viewing the video on Peertube.
There are basically 2 ways to join the chat room associated to a video:
opening a web page (with an url like https://yourinstance.tld/plugins/livechat/router/webchat/room/8df24108-6e70-4fc8-b1cc-f2db7fcdd535), using a XMPP client (and joining a room like xmpp://8df24108-6e70-4fc8-b1cc-f2db7fcdd535@room.yourinstance.tld?join) Warning Joining the chat using a XMPP client is not always possible. It requires some DNS and server configuration. It will only be possible if instance’s admins have correctly setup the external XMPP clients connection feature.
Warning Don’t try to gues these url and connection methods yourself. Please report to next chapters.
Chat discovery Using ActivityPub The livechat plugin adds some data in Video ActivityPub objects, so that the chat can be discovered.
Info This requires Peertube >= 5.1
This follows the FEP-1970 recommendations.
Warning At the time of the writing, this FEP is in draft status, and the livechat plugin is a Proof-of-concept. Until the FEP is adopted, the specification can change, and the livechat plugin will be adapted accordingly.
Basically, the chat will be declared as attachments on the Video object, using the discussion relation.
By default, here is an example of what you will get:
{ "@context": [ "https://www.w3.org/ns/activitystreams", "https://w3id.org/security/v1", { "RsaSignature2017": "https://w3id.org/security#RsaSignature2017" }, { // ... } ], "to": [ "https://www.w3.org/ns/activitystreams#Public" ], "cc": [ "https://yourinstance.tld/accounts/root/followers" ], "type": "Video", "id": "https://yourinstance.tld/videos/watch/8df24108-6e70-4fc8-b1cc-f2db7fcdd535", "name": "The video title", // ... "url": [ /* ... */ ], "attachment": [ { "type": "Link", "name": "Chat for live stream: The video title", "rel": "discussion", "href": "https://yourinstance.tld/plugins/livechat/router/webchat/room/8df24108-6e70-4fc8-b1cc-f2db7fcdd535" } ] }In case the instance has activated the external XMPP clients connection feature:
{ "@context": [ "https://www.w3.org/ns/activitystreams", "https://w3id.org/security/v1", { "RsaSignature2017": "https://w3id.org/security#RsaSignature2017" }, { // ... } ], "to": [ "https://www.w3.org/ns/activitystreams#Public" ], "cc": [ "https://yourinstance.tld/accounts/root/followers" ], "type": "Video", "id": "https://yourinstance.tld/videos/watch/8df24108-6e70-4fc8-b1cc-f2db7fcdd535", "name": "The video title", // ... "url": [ /* ... */ ], "attachment": [ { "type": "Link", "name": "Chat for live stream: The video title", "rel": "discussion", "href": "https://yourinstance.tld/plugins/livechat/router/webchat/room/8df24108-6e70-4fc8-b1cc-f2db7fcdd535" }, { "type": "Link", "name": "Chat for live stream: The video title", "rel": "discussion", "href": "xmpp://8df24108-6e70-4fc8-b1cc-f2db7fcdd535@room.yourinstance.tld?join" } ] }Algorithm If you want to display the chat in a web page or in an iframe, here is what you should do:
get the Video ActivityPub object, if there is no attachment key, stop. loop through the attachment values (if attachment is not an array, just iterate on this single value) search for an entry with rel === discussion, and with href using the https scheme (that begins with https://) if found, open this href If you want to open the chat room using the XMPP protocol:
get the Video ActivityPub object, if there is no attachment key, stop. loop through the attachment values (if attachment is not an array, just iterate on this single value) search for an entry with rel === discussion, and with href using the xmpp scheme (that begins with xmpp://) if found, open this xmpp uri with your client, or connect to the XMPP room at that address Additional notes In the ActivityPub object, there is also a peertubeLiveChat entry. Don’t use the content of this entry. This is specific to the livechat plugin, and can be changed or removed in a near future. It is currently required for some endpoint discovery.
Using Podcast RSS feed The livechat plugin adds some data in Podcast RSS feeds under the <podcast:liveItem>, so that the chat can be discovered for live streams.
Info This requires Peertube >= 5.2
Info The <podcast:chat> element is currently only supported for live streams.
This follows the <podcast:chat> proposal.
Warning At the time of the writing, this proposal is in draft status, and the livechat plugin is a Proof-of-concept. Until the proposal is adopted, the specification can change, and the livechat plugin will be adapted accordingly.
Basically, the chat will be declared as tag under on the <podcast:liveItem> element.
By default, here is an example of what you will get:
<podcast:liveItem status="live" start="2023-07-06T18:00:00.000Z"> <title>The video title</title> <guid isPermaLink="false">e32b4890-983b-4ce5-8b46-f2d6bc1d8819_2023-07-06T18:00:00.000Z</guid> <link>https://yourinstance.tld/videos/watch/8df24108-6e70-4fc8-b1cc-f2db7fcdd535</link> <podcast:socialInteract uri="https://yourinstance.tld/videos/watch/8df24108-6e70-4fc8-b1cc-f2db7fcdd535" protocol="activitypub" accountUrl="https://yourinstance.tld/a/youraccount" /> <enclosure url="https://yourinstance.tld/path/to/video/master.m3u8" type="application/x-mpegURL" /> <podcast:alternateEnclosure type="application/x-mpegURL" lang="en" title="HLS" default="true"> <podcast:source uri="https://yourinstance.tld/path/to/video/master.m3u8" /> </podcast:alternateEnclosure> <itunes:image href="https://yourinstance.tld/lazy-static/previews/8df24108-6e70-4fc8-b1cc-f2db7fcdd535.jpg" /> <podcast:chat server="yourinstance.tld" protocol="xmpp" embedUrl="https://yourinstance.tld/plugins/livechat/router/webchat/room/8df24108-6e70-4fc8-b1cc-f2db7fcdd535" /> </podcast:liveItem>In case the instance has activated the external XMPP clients connection feature:
<podcast:liveItem status="live" start="2023-07-06T18:00:00.000Z"> <title>The video title</title> <guid isPermaLink="false">e32b4890-983b-4ce5-8b46-f2d6bc1d8819_2023-07-06T18:00:00.000Z</guid> <link>https://yourinstance.tld/videos/watch/8df24108-6e70-4fc8-b1cc-f2db7fcdd535</link> <podcast:socialInteract uri="https://yourinstance.tld/videos/watch/8df24108-6e70-4fc8-b1cc-f2db7fcdd535" protocol="activitypub" accountUrl="https://yourinstance.tld/a/youraccount" /> <enclosure url="https://yourinstance.tld/path/to/video/master.m3u8" type="application/x-mpegURL" /> <podcast:alternateEnclosure type="application/x-mpegURL" lang="en" title="HLS" default="true"> <podcast:source uri="https://yourinstance.tld/path/to/video/master.m3u8" /> </podcast:alternateEnclosure> <itunes:image href="https://yourinstance.tld/lazy-static/previews/8df24108-6e70-4fc8-b1cc-f2db7fcdd535.jpg" /> <podcast:chat server="yourinstance.tld" protocol="xmpp" space="8df24108-6e70-4fc8-b1cc-f2db7fcdd535@room.yourinstance.tld" embedUrl="https://yourinstance.tld/plugins/livechat/router/webchat/room/8df24108-6e70-4fc8-b1cc-f2db7fcdd535" /> </podcast:liveItem>Algorithm If you want to display the chat in a web page or in an iframe, here is what you should do:
get the Podcast RSS feed for the channel, if there is no <podcast:liveItem> element under the <channel>, stop. find the <podcast:liveItem> you are looking for <podcast:socialInteract> can be used to cross-reference the items with ActivityPub if there is no <podcast:chat> element under the <podcast:liveItem>, stop. loop through the <podcast:chat> values (if <podcast:chat> is not an array, just iterate on this single value) there should only be one, but you should expect to handle several just in case search for the first entry protocol === xmpp and an embedUrl attribute if found, open this embedUrl If you want to open the chat room using the XMPP protocol:
get the Podcast RSS feed for the channel, if there is no <podcast:liveItem> element under the <channel>, stop. find the <podcast:liveItem> you are looking for <podcast:socialInteract> can be used to cross-reference the items with ActivityPub loop through the <podcast:chat> values (if <podcast:chat> is not an array, just iterate on this single value) there should only be one, but you should expect to handle several just in case search for the first entry protocol === xmpp and a space attribute space should be an XMPP JID for a MUC if found, open this XMPP JID with your client after converting it to a join URI, or connect to the XMPP room at that address `,description:"Displaying the livechat with 3rd party software.",tags:[],title:"Third party",uri:"/peertube-plugin-livechat/eu/technical/thirdparty/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa",content:` EzarpenakPeerTube Livechat osagarriaren ezarpenak
Kanpoko autentifikazioaPeerTube Livechat osagarriaren ezarpenak - Kanpoko autentifikazioa
Prosody mod_firewallProsody zerbitzariaren suebaki-arau aurreratuak
Erabilera aurreratuaEginbide aurreratu batzuk
XMPP bezeroakBaimendu konexioak XMPP bezeroak erabiliz
Matterbridge erabiltzeaMatterbridge erabiltzea beste txat batzuekin zubia egiteko`,description:"PeerTube Livechat osagarriaren administrazioa",tags:[],title:"Administrazio-dokumentazioa",uri:"/peertube-plugin-livechat/eu/documentation/admin/index.html"},{breadcrumb:"Peertube livechat > Lagundu",content:"Ez duzu programatzen jakin behar osagarri honetan laguntzen hasteko! Beste ekarpen batzuk ere oso baliotsuak dira, besteak beste: softwarea probatu eta akatsen berri eman dezakezu, zure iritzia eman, interesatzen zaizkizun eginbideak, erabiltzaile-interfazea, diseinua, …",description:"Eman zure iritzia",tags:[],title:"Eman zure iritzia",uri:"/peertube-plugin-livechat/eu/contributing/feedback/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Administrazio-dokumentazioa",content:` Info Eginbide hau livechat osagarriaren 11.0.0 bertsioarekin dator. mod_firewall gai dezakezu zure Prosody zerbitzarian.
Horrela, PeerTubeko administratzaileek suebaki-arau aurreratuak definitu ahal izango dituzte.
Warning Arau hauek zerbitzarian kode arbitrarioa exekutatzeko erabil litezke. Ostatu-hornitzailea bazara eta ez baduzu nahi PeerTubeko administratzaileek horrelako arauak idaztea, lineako edizioa desgai dezakezu disable_mod_firewall_editing fitxategi bat sortuz osagarriaren direktorioan (plugins/data/peertube-plugin-livechat/disable_mod_firewall_editing). Aukera hau esplizituki desgaitu behar da, PeerTubeko administratzaileek dagoeneko kode arbitrarioa exekuta baitezakete edozein osagarri instalatuz. Hala ere, mod_firewall erabil dezakezu fitxategiak zuzenean zerbitzarian editatuz.
Editatu arauak Lehenik, eginbidea gaitu behar duzu osagarriaren ezarpenetan.
Ezarpenen azpian, “Konfiguratu mod_firewall” botoi bat aurkituko duzu. Botoi honek konfigurazio-orri bat irekiko du.
Hemen hainbat konfigurazio-fitxategi gehi ditzakezu.
Fitxategi bakoitza gai/desgai dezakezu.
Fitxategiak ordena alfabetikoan kargatuko dira. Zenbaki bat erabil dezakezu aurrizki gisa ordena erraz aukeratzeko.
Info Suebaki-arau hauek zuzenean zerbitzarian ere edita ditzakezu, plugins/data/peertube-plugin-livechat/prosody/mod_firewall_config/ direktorioan. Fitxategi-izenek karaktere alfanumerikoak, azpimarrak eta marratxoak soilik izan ditzakete. Luzapenak .pfw izan behar du, edo .pfw.disabled fitxategi bat desgaitu nahi baduzu. Ziurtatu peertube sistema-erabiltzaileak fitxategi hauetan idazteko sarbidea duela; bestela, web bidezko edizio-interfazeak huts egingo du. Fitxategi hauek editatu ondoren, prosody birkargatu behar duzu. Hori egin daiteke osagarriaren ezarpenak gordez, mod_firewall konfigurazioa web-interfazean gordez, edo PeerTube berrabiaraziz.
Konfigurazioa gordetzean, zerbitzariak automatikoki birkargatuko du, eta zure arauak berehala aplikatuko dira. Prosodyren errore-erregistroan analisi-errorerik ez dagoela egiazta dezakezu. Horretarako, plugins/data/peertube-plugin-livechat/prosody/prosody.err fitxategia irakur dezakezu, edo Prosodyren azken erroreak erakutsiko dituen diagnostiko-tresna erabili.
Adibideak Ez izan zalantzarik zure arauak partekatzeko. Horretarako, adibidez, orri hau edita dezakezu.`,description:"Prosody zerbitzariaren suebaki-arau aurreratuak",tags:[],title:"Prosody mod_firewall",uri:"/peertube-plugin-livechat/eu/documentation/admin/mod_firewall/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Erabiltzaile-dokumentazioa > Igorleentzat > Txatbota",content:`Aldian-aldian mezuak bidaliko dituzten hainbat tenporizadore konfigura ditzakezu. Mezu hauek botak bidaliko ditu X minuturo. Adibidez, botak babesleei buruzko informazioa bidal dezake 5 minuturo.
Tip Txat-gelan erabiltzailerik ez badago, botak ez du mezurik bidaliko.
Tenporizadorea Aldian-aldian mezuak bidaliko dituzten hainbat tenporizadore konfigura ditzakezu. Mezu hauek botak bidaliko ditu X minuturo. Adibidez, botak babesleei buruzko informazioa bidal dezake 5 minuturo.
Mezu bat lerro bakoitzeko. Hainbat mezu badaude, bat ausaz aukeratuko du X minuturo.
Bidali X minuturo Botak mezua X minuturo argitaratuko du.`,description:"Botak aldian-aldian mezu batzuk bidal ditzake.",tags:[],title:"Tenporizadoreak",uri:"/peertube-plugin-livechat/eu/documentation/user/streamers/bot/quotes/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Administrazio-dokumentazioa > Erabilera aurreratua",content:`Txat-modulu hau XMPP protokoloan oinarrituta dago, Jabber izenez ere ezaguna. Beraz, txatetara konekta daiteke XMPP bezero-softwarea erabiliz. Hori erabilgarria izan daiteke, adibidez, moderazio-eragiketak errazteko.
Eginbide hauei lotutako erabiltzaile-dokumentaziorako, ikusi erabiltzaile-dokumentazioaren orria.
Info Eginbide hauek gaitzeko, konfigurazio-aldaketak egin behar dira zerbitzarian eta DNS erregistroetan. Ezin da PeerTuberen interfazetik soilik konfiguratu, eta sistema-administrazioko oinarrizko trebetasun batzuk behar dira.
Hasi saioa zure PeerTube kontuan Warning Eginbide hau ez dago oraindik erabilgarri, eta osagarriaren etorkizuneko bertsio batean etorriko da.
Kanpoko XMPP kontu bat erabiliz konektatzea Eginbide hau gaitzeko, zure zerbitzaria eta DNS erregistroak konfiguratu beharko dituzu, XMPP bezeroek osagarri honek barnean erabiltzen duen Prosody zerbitzaria aurkitu eta atzitu ahal izan dezaten.
Osagarriaren ezarpenak Hasteko, joan zure instantziako livechat osagarriaren ezarpenetara, eta gaitu “Gaitu geletara kanpoko XMPP kontuekin konektatzea” ezarpena. Ezarpen hau markatuz gero, ezarpen berriak agertuko dira behean.
Lehenik, “Prosodyren zerbitzaritik zerbitzarirako ataka” eremua. Lehenespenez 5269 da, zerbitzu honetarako ataka estandarra. Hala ere, beste ataka batera alda dezakezu, zure zerbitzarian dagoeneko erabiltzen ari bada.
Ondoren, “Zerbitzaritik zerbitzarirako sare-interfazeak” eremuak zerbitzariak zein sare-interfazetan entzun behar duen zehazteko aukera ematen du. “*, ::” balio lehenetsiak IP helbide guztietan entzun behar dela adierazten du. Balio horiek alda ditzakezu, IP helbide jakin batzuetan soilik entzun nahi baduzu. Sintaxia ezarpenaren ondoan azaltzen da.
“Ziurtagirien karpeta” ezarpena hutsik utz dezakezu. Kasu horretan, osagarriak auto-sinatutako ziurtagiriak sortuko ditu automatikoki. XMPP zerbitzari batzuek konektatzeari uko egin diezaiokete, beren konfigurazioaren arabera. Kasu horretan, zerbitzariko bide bat adieraz dezakezu hemen, eta bertan jarri beharko dituzu moduluak erabiliko dituen ziurtagiriak. Zure ardura da haiek sortzea eta berritzea. Ikusi behean informazio gehiagorako.
Suebakia Konfiguratutako ataka (lehenespenez 5269) ireki behar duzu zure suebakian.
Zure PeerTuberako Docker erabiltzen baduzu, docker-compose.yml fitxategia aldatu behar duzu peertube edukiontziaren 5269 ataka irekitzeko, kanpotik hartara konektatu ahal izateko.
DNS DNS erregistroak gehitu behar dituzu, urruneko zerbitzariek “room.your_instance.tld” eta “external.your_instance.tld” osagaiak aurki ditzaten.
Hori egiteko modurik errazena “room” eta “external” azpidomeinuetarako SRV erregistroak gehitzea da:
erregistroaren izena: _xmpp-server._tcp.room.your_instance.tld. (ordeztu «your_instance.tld» zure instantziaren URIarekin)
TTL: 3600
klasea: IN
SRV: 0
lehentasuna: 0
pisua: 5
ataka: 5269 (egokitu ataka lehenetsia aldatu baduzu)
helburua: your_instance.tld. (ordeztu zure instantziaren URIarekin)
erregistroaren izena: _xmpp-server._tcp.external.your_instance.tld. (ordeztu «your_instance.tld» zure instantziaren URIarekin)
TTL: 3600
klasea: IN
SRV: 0
lehentasuna: 0
pisua: 5
ataka: 5269 (egokitu ataka lehenetsia aldatu baduzu)
helburua: your_instance.tld. (ordeztu zure instantziaren URIarekin)
Kontuz “your_instance.tld” ondorengo puntua mantentzeko.
dig komandoa erabiliz zure erregistroak egiaztatzean, honen antzeko emaitza lortu beharko zenuke:
$ dig +short _xmpp-server._tcp.room.videos.john-livingston.fr. SRV 0 5 5269 videos.john-livingston.fr. $ dig +short _xmpp-server._tcp.external.videos.john-livingston.fr. SRV 0 5 5269 videos.john-livingston.fr.5269 ataka estandarra erabiltzen ez baduzu, SRV erregistro bat ere gehitu behar duzu _xmpp-server._tcp.your_instance.tld. helbiderako (goikoaren berdina, room. aurrizkirik gabe). Jakina, erregistro hau gehi dezakezu ataka estandarra erabiltzen baduzu ere. Horrela ere funtzionatuko du.
Ziurtagiri fidagarriak erabiltzea Osagarri honek lehenespenez erabiltzen dituen auto-sinatutako ziurtagiriak baztertu egin ditzakete XMPP zerbitzari batzuek, segurtasun-arrazoiengatik.
Ziurtagiri-agintaritza batek baliozkotutako ziurtagiriak erabil daitezke. Hala ere, horrek sistema-administrazioko ezagutza aurreratuak eskatzen ditu. Izan ere, erabilera-kasu posible asko daudenez, ezinezkoa da egoera guztiak hemen dokumentatzea. Beraz, dokumentazio honek lortu beharreko helburua baino ez du azalduko, eta egoera “oinarrizko” baterako soilik egokia izango den adibide bat emango du (PeerTuberen eskuzko instalazioa, letsencrypt erabiliz). Beste egoera batean bazaude (Docker instalazioa, beste agintaritza batek sinatutako ziurtagiriak, etab.), zuk zeuk egokitu beharko duzu planteamendu hau.
Oinarrizko printzipioa Zure ardura da your_instance.tld eta room.your_instance.tld domeinuetarako baliozko ziurtagiriak sortzea. Prosodyk onartzen duen edozein metodo erabil dezakezu.
Ondoren, ziurtagiri horiek peertube erabiltzaileak atzi dezakeen karpeta batean jarri behar dituzu, eta karpeta hori zehaztu osagarriaren “Ziurtagirien karpeta” ezarpenean.
Tip ProsodyCtl tresna erabili nahi baduzu ziurtagiriak inportatzeko, tresna hori erabilgarri dago (PeerTube abiarazi ondoren) komando hau erabiliz (zure PeerTube datu-karpetaren bidea egokituz, eta “xxx” prosodyctl-i pasatu nahi dizkiozun argumentuekin ordeztuz): sudo -u peertube /var/www/peertube/storage/plugins/data/peertube-plugin-livechat/prosodyAppImage/squashfs-root/AppRun prosodyctl --config /var/www/peertube/storage/plugins/data/peertube-plugin-livechat/prosody/prosody.cfg.lua xxx
Osagarriak egunean behin egiaztatuko du karpeta honetako fitxategiren bat aldatu den, eta Prosody birkargatuko du beharrezkoa bada.
Kasu errazerako metodoa Hemen suposatzen dugu zure PeerTube instalazioa “klasikoa” dela (Docker erabili gabe), eta ziurtagiriak letsencrypt-ek sortzen dituela, certbot tresna erabiliz.
Lehenik eta behin, room.your_instance.tld azpidomeinurako ziurtagiri bat sortu beharko dugu: hau da MUC (XMPP txat-gelak) osagaiaren URIa. Konexioak your_instance.tld helbidean egiten badira ere, azpidomeinu honetarako baliozko ziurtagiri bat beharko dugu.
Beraz, hasi room.your_instance.tld helbiderako DNS sarrera bat konfiguratuz, zure zerbitzarira seinalatzen duena. CNAME sarrera bat erabil dezakezu (edo A sarrera bat eta AAAA sarrera bat).
Ondoren, nginx erabiliko dugu (zure PeerTuberako dagoeneko instalatuta dagoena) certbot ziurtagiria sortzeko. Gune berri bat sortuko dugu. /etc/nginx/site-available/room.peertube fitxategian, gehitu hau:
server { listen 80; listen [::]:80; server_name room.your_instance.tld; location /.well-known/acme-challenge/ { default_type "text/plain"; root /var/www/certbot; } location / { return 301 https://your_instance.tld; } }Ondoren, gaitu gunea:
ln -s /etc/nginx/sites-available/room.peertube /etc/nginx/sites-enabled/ systemc reload nginxOndoren, geroago ziurtagiriak inportatuko ditugun karpeta prestatuko dugu. Hemen suposatzen dugu osagarria dagoeneko aktibo duzula. Karpeta hau sortuko dugu (lehendik ez badago), peertube erabiltzailearekin, baimen-arazorik ez dagoela ziurtatzeko:
sudo -u peertube mkdir /var/www/peertube/storage/plugins/data/peertube-plugin-livechat/prosody/certsOrain karpeta hau konfiguratu behar duzu osagarriaren ezarpenetan, “Ziurtagirien karpeta” parametrorako. Garrantzitsua da orain egitea; bestela, ziurtagiriak inportatzeko scriptak ziurtagiriak karpeta okerrean jarriko ditu.
Certbot konfiguratuko dugu sortutako ziurtagiriak Prosody karpetara inporta ditzan. Osagarrian paketatutako ProsodyCtl tresna erabil dezakegu.
Oharra: erabilgarri egon dadin, osagarria gutxienez behin abiarazi behar da.
/etc/letsencrypt/renewal-hooks/deploy/prosody.sh fitxategi bat sortuko dugu, eduki honekin:
#!/usr/bin/env sh /var/www/peertube/storage/plugins/data/peertube-plugin-livechat/prosodyAppImage/squashfs-root/AppRun prosodyctl \\ --root \\ --config /var/www/peertube/storage/plugins/data/peertube-plugin-livechat/prosody/prosody.cfg.lua \\ cert import \\ room.your_instance.tld your_instance.tld /etc/letsencrypt/liveOndoren, ziurtagiria sortzeko eskatuko dugu:
certbot -d room.videos.john-livingston.frCertbotek ziurtagiria sortzeko hainbat metodo eskaintzen badizkizu, aukeratu “nginx”.
Normalean, orain ziurtagiriak konfiguratutako karpetan aurkitu beharko zenituzke.
Oharra: hau lehen aldiz egiten duzunean, Prosody birkargatu beharko duzu. Modurik errazena PeerTube berrabiaraztea da.
Docker kasurako metodoa Metodo honek PeerTuberen ofizialki onartutako Docker gidarekin funtzionatzen du.
Lehenik, ziurtatu room.your_instance.tld helbiderako DNS sarrera bat sortzen duzula, zure zerbitzarira seinalatzen duena. CNAME sarrera bat erabil dezakezu (edo A sarrera bat eta AAAA sarrera bat). Beharrezkoa da Let’s Encrypt-ek domeinua baliozkotu dezan ziurtagiria sortzeko.
Sartu zure docker-compose.yml fitxategia dagoen direktorioan.
Ireki shell bat certbot edukiontzian:
docker exec -it certbot /bin/shExekutatu certbot:
certbotGaldera batzuk egingo zaizkizu. Sartu 2 autentifikazio motarako:
How would you like to authenticate with the ACME CA? Select the appropriate number [1-2] then [enter] (press 'c' to cancel): 2Sartu room.your_instance.tld domeinu-izena:
Please enter the domain name(s) you would like on your certificate (comma and/or space separated) (Enter 'c' to cancel): room.your_instance.tldSartu PeerTube web-zerbitzariak Let’s Encrypt-en eskaerak zerbitzatzen dituen direktorioa, /var/www/certbot:
Input the webroot for <room.your_instance.tld>: (Enter 'c' to cancel): /var/www/certbotHonen antzeko irteera bat ikusi beharko zenuke:
Successfully received certificate. Certificate is saved at: /etc/letsencrypt/live/room.your_instance.tld/fullchain.pem Key is saved at: /etc/letsencrypt/live/room.your_instance.tld/privkey.pemExekutatu beheko komandoa certbot edukiontziaren barruan, ziurtagiri berrietarako eta gako pribatuetarako irakurtzeko sarbidea emateko peertube taldeari. Oharra: horrek fitxategiak irakurgarri ere egingo ditu ostalari-sistemako 999 IDa duen taldearentzat. Begiratu zure sistemako taldeak, arriskutsua den ebaluatzeko, komando hau exekutatu aurretik.
chown -R root:999 /etc/letsencrypt/live; \\ chmod 750 /etc/letsencrypt/live; \\ chown -R root:999 /etc/letsencrypt/archive; \\ chmod 750 /etc/letsencrypt/archive; \\ find /etc/letsencrypt/ -name 'privkey*' -exec chmod 0640 {} \\;Irten certbot edukiontzitik:
exitAldatu zure docker-compose.yml fitxategia, certbot zerbitzuaren azpiko entrypoint lerroa honela aldatuz. Goikoaren berdina da, baina ziurtagiria berritzen den bakoitzean automatikoki exekutatzeko.
entrypoint: /bin/sh -c "trap exit TERM; while :; do certbot renew --webroot -w /var/www/certbot; chown -R root:999 /etc/letsencrypt/live; chmod 750 /etc/letsencrypt/live; chown -R root:999 /etc/letsencrypt/archive; chmod 750 /etc/letsencrypt/archive; find /etc/letsencrypt/ -name 'privkey*' -exec chmod 0640 {} +; sleep 12h & wait $\${!}; done;"docker-compose.yml aldatzen jarraituz, gehitu certbot ziurtagirien bolumena peertube edukiontzian. Honen antzekoa izan beharko luke:
volumes: - ./docker-volume/certbot/conf:/etc/letsencryptBerrabiarazi zure zerbitzuak:
docker-compose down; docker-comopse up -dZure PeerTube administrazio-ezarpenetako livechat osagarriaren ezarpenetan, ezarri ziurtagirien direktorioa honela:
/etc/letsencrypt/liveGorde osagarriaren ezarpenak eta egiaztatu Prosodyk ziurtagiriak ikusten dituela:
docker-compose exec -u peertube \\ peertube \\ /data/plugins/data/peertube-plugin-livechat/prosodyAppImage/squashfs-root/AppRun \\ prosodyctl \\ --config /data/plugins/data/peertube-plugin-livechat/prosody/prosody.cfg.lua \\ check certsArazoak konpontzea Ezin baduzu funtzionarazi, diagnostiko-tresna erabil dezakezu (botoi bat dago osagarriaren ezarpen-orriaren goialdean), eta arretaz begiratu «Prosody check» atala.`,description:"Baimendu konexioak XMPP bezeroak erabiliz",tags:[],title:"XMPP bezeroak",uri:"/peertube-plugin-livechat/eu/documentation/admin/advanced/xmpp_clients/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Administrazio-dokumentazioa",content:` XMPP bezeroakBaimendu konexioak XMPP bezeroak erabiliz
Matterbridge erabiltzeaMatterbridge erabiltzea beste txat batzuekin zubia egiteko`,description:"Eginbide aurreratu batzuk",tags:[],title:"Erabilera aurreratua",uri:"/peertube-plugin-livechat/eu/documentation/admin/advanced/index.html"},{breadcrumb:"Peertube livechat > Lagundu",content:`Garatu nahi dituzun eginbideei buruz hitz egin beti, zure arazoa jorratzen duen arazo-txostena sortuz edo bilatuz eta iruzkinduz, lanean hasi aurretik; eta jakinarazi komunitateari kodetzen hasten zarela, arazo-txostena zuretzat hartuz.
Pull Requestak main adarrean egin behar dira.
Note 2023ko martxora arte, ekarpenak develop adarrean egiten ziren. Prozedura hori zaharkituta dago orain.
Osagarri hau eraikitzeko aurrebaldintzak Oso gomendagarria da kontzeptu hauek ezagutzea:
Git NodeJS NPM Typescript Osagarria eraikitzeko, pakete hauek izan behar dituzu:
git npm (>=8.x) nodejs (>=14.x) build-essential coreutils wget reuse Kontuan hartu osagarri honek AppImage bat behar duela Prosody XMPP zerbitzarirako. AppImage hori Prosody AppImage albo-proiektuak eskaintzen du. build-prosody.sh scriptak urruneko biltegi horri erantsitako bitarrak deskargatzen ditu, eta haien sha256 hash-batura zuzena dela egiaztatzen du.
Garatu Klonatu biltegia, eraiki osagarria eta sortu zure eginbide-adarra:
# Klonatu biltegia. Ez ahaztu --recursive azpimoduluak klonatzeko. git clone https://github.com/JohnXLivingston/peertube-plugin-livechat.git --recursive cd peertube-plugin-livechat # Instalatu NPM mendekotasunak eta eraiki modulua lehen aldiz: npm install # Eraiki osagarria aldaketa baten ondoren: npm run build # Biltegiaren fork bat baduzu, gehitu urruneko gisa (adibidea): git remote add me git@github.com:MY_GITHUB_ACCOUNT/peertube-plugin-livechat.git # Sortu adar lokal bat zure garapenetarako, eta aldatu hartara (adibidea): git checkout my_development # Oharra: arazo-txosten bat lotuta badago, erabili fix_1234 adarraren izen gisa (1234 arazo-txostenaren zenbakia izanik) # Zure aldaketak proposatzeko, bidali zure adarra zure biltegira (adibidea): git push --set-upstream me my_development # Ondoren, joan zure GitHub biltegira web-nabigatzailearekin Pull Requesta proposatzeko (ikusi argibide gehigarriak behean)Zure kodea erakusteko eta iritziak eskatzeko prest zaudenean, bidali zirriborro gisako Pull Request bat. Batu aurretik kode-berrikuspen baterako prest zaudenean, bidali Pull Request bat. Edonola ere, lotu zure PRa konpontzen dituen arazo-txostenekin GitHuben sintaxia erabiliz: “fixes #arazo_zenbakia”.
Front-end kodea client karpetan dago, eta back-end kodea server karpetan. Partekatutako kode batzuk shared karpetan daude.
Argibide orokorretarako (osagarriak garatzea, eraikitzea, instalatzea, …), ikusi PeerTuberen dokumentazioa.
Osagarria arazketa-eginbide gehigarriekin eraiki dezakezu, hau erabiliz besterik gabe:
NODE_ENV=dev npm run buildOsagarri hau REUSE arauekin bat dator: SPDX goiburuak erabiltzen ditu iturburu-kodearen lizentzia-informazioa identifikatzeko. Informazio gehiago REUSE webgunean. reuse komando-lerroko tresna erabil dezakezu goiburuak eguneratzen laguntzeko. npm run lint komandoak reuse komandoa erabiliko du betetzen dela egiaztatzeko. Ez ahaztu zure copyright informazioa SPDX goiburuetan gehitzea kodea aldatzen duzunean.
ESBuild vs Typescript Osagarri honek ESBuild erabiltzen du frontend kodea sortzeko, peertube-plugin-quickstart osagarri ofizialak bezala. ESBuildek Typescript kudea dezake, baina ez ditu motak egiaztatzen (ikusi ESBuilden dokumentazioa). Horregatik, lehenik Typescript konpilatzen dugu -noEmit aukerarekin, motak egiaztatzeko soilik (check:client:ts package.json fitxategian). Ondoren, dena ondo badago, ESBuild exekutatzen dugu javascript konpilatua sortzeko.
Arazketa modua Osagarri honek arazketa modu bat du, atzerapen batzuk laburtzen dituena. Adibidez, erregistro-fitxategi batzuk bi minuturo txandakatuko dira, egunean behin ordez. Horri esker, errazago probatu daitezke normalean orduak edo egunak itxaron beharko liratekeen ekintza batzuk.
Modu hau gaitzeko, /var/www/peertube/storage/plugins/data/peertube-plugin-livechat/debug_mode fitxategia sortu besterik ez duzu egin behar (/var/www/peertube/storage/ zure instalazioko bide zuzenarekin ordeztuz).
Fitxategi hori egote hutsa nahikoa da arazketa modua abiarazteko. Kontuan hartzen dela ziurtatzeko, zure PeerTube instantzia berrabiarazi dezakezu.
Fitxategi honek JSON eduki bat izan dezake aukera aurreratuagoak gaitzeko. Dauden parametroen zerrenda ikusteko, begiratu server/lib/debug.ts. Berrabiarazi PeerTube edukia aldatzen duzun bakoitzean.
Warning Ez gaitu modu hau ekoizpen-zerbitzari batean, ezta zerbitzari publiko batean ere. Segurtasun-arazoak sor ditzake.
Berrabiarazi Prosody Arazketa modua gaituta dagoenean, Prosody berrabiarazi dezakezu API dei hau erabiliz: http://your_instance.tld/plugins/livechat/router/api/restart_prosody. Dei honek ez du autentifikaziorik behar. Komando-lerrotik egin daiteke, adibidez curl http://your_instance.tld/plugins/livechat/router/api/restart_prosody erabiliz.
Prosody araztailea Prosody AppImagea urruneko araztaile batera konekta daiteke MobDebug erabiliz.
Horretarako, MobDebug konfiguratu behar duzu peertube erabiltzaileak atzi dezakeen karpeta batean. Ondoren, gehitu hau debub_mode fitxategian:
{ "debug_prosody": { "debugger_path": "/the_path_to_mobdebug/src", "host": "localhost", "port": "8172" } }host eta port aukerakoak dira. debugger_path aukerak MobDebug .lua fitxategia dagoen karpetara seinalatu behar du.
Berrabiarazi PeerTube.
Abiarazi zure araztaile-zerbitzaria.
Prosody araztailera konekta dadin, deitu http://your_instance.tld/plugins/livechat/router/api/restart_prosody?debugger=true APIari. Dei honek ez du autentifikaziorik behar. Komando-lerrotik egin daiteke, adibidez curl http://your_instance.tld/plugins/livechat/router/api/restart_prosody?debugger=true erabiliz. Zure arazketa-zerbitzaria ere konfigura dezakezu eskaera hau automatikoki abiarazteko.
Ondoren, Prosody berrabiaraziko da, araztailera konektatuz.
Garapen-ingurune azkarra Docker erabiliz Tutorial bat dago, frantsesez, PeerTuberen foroan, Docker erabiliz garapen-ingurune bat azkar nola sortu azaltzen duena.
Hortik biltegi bat sortu zen; ikusi pt-plugin-dev.
Oharra: arrazoi ezezagun batengatik, Prosodyk ezin ditu edukiontzien DNS helbideak ebatzi lua-unbound liburutegia erabiltzean. Osagarrian konponbide zikin bat dago: sortu /data/plugins/data/peertube-plugin-livechat/no_lua_unbound fitxategi bat zure docker-volumes karpetan, eta berrabiarazi edukiontziak.
Eraiki eta instalatu osagarria azkar Aldaketak egiten dituzunean, ez duzu beti proiektu osoa berriz eraiki eta osagarria zure garapen-ingurunean berriz instalatu behar. Aldatutako zatia soilik eraiki dezakezu (adibidez, bezero-fitxategiak soilik aldatu badituzu: npm run build:client). Begiratu package.json fitxategiak eskuragarri dauden eraikitze-scriptak ikusteko.
Osagarria zure garapen-instantzian instalatuta dagoenean eta mendekotasunik aldatu ez baduzu, zure lana azkar instala dezakezu urrats hauek jarraituz:
berriz eraiki osagarriaren beharrezko zatiak (bezeroa, estiloak, …), gainidatzi zure garapen-instantziako data/plugins/node_modules/peertube-plugin-livechat/dist/ edukia osagarriaren dist karpetaren edukiarekin, aldatu errekurtsiboki plugins/node_modules/peertube-plugin-livechat/dist/ fitxategien jabea zure peertube erabiltzailera, berrabiarazi zure instantzia. Errendimendu-probak livechat-perf-test biltegiak errendimendu-probak egiteko tresna batzuk ditu. Kodearen hobekuntzak ebaluatzeko edo botila-lepoak aurkitzeko erabil daiteke.`,description:"Garatu",tags:[],title:"Garatu",uri:"/peertube-plugin-livechat/eu/contributing/develop/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Erabiltzaile-dokumentazioa > Igorleentzat > Txatbota",content:`Bota komandoei erantzuteko konfigura dezakezu. Komando bat “!” batekin hasten den mezu bat da; adibidez, “!help” mezuak “help” komandoa deitzen du.
Hainbat komando konfigura ditzakezu.
Komandoa Komandoa, hasierako “!” gabe. Adibidez, “help”, “sponsor”, …
Mezua Bidali beharreko mezua.`,description:"Botak hainbat komandori erantzun diezaieke.",tags:[],title:"Komandoak",uri:"/peertube-plugin-livechat/eu/documentation/user/streamers/bot/commands/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Erabiltzaile-dokumentazioa",content:`OBS igorpen-software libre eta kode irekiko ezaguna da, zure zuzeneko igorpenetarako gaitasun aurreratuak dituena. Orri honetan, zure zuzeneko txatak OBS erabiliz kudeatzeko aholku batzuk aurkituko dituzu.
OBS gainjartzea Txata erraz sar dezakezu zure bideo-igorpenean.
“Partekatu txataren esteka” eginbidea erabil dezakezu zure txaterako URL bat sortzeko. Botoi hau txataren ondoan egon beharko litzateke bideoaren jabea bazara (zure zerbitzariko administratzaileek desaktibatu ez badute behintzat).
Markatu “Irakurtzeko soilik” kontrol-laukia leiho modalean.
Ondoren, erabili esteka hau “web-nabigatzaile iturburu” gisa OBSn.
“Atzealde gardena (zuzenekoekin integratzeko, OBSrekin kasu)” aukera erabil dezakezu OBSn atzeko plano gardena izateko. Atzeko planoaren gardentasuna pertsonalizatu nahi baduzu, CSS hau gehi dezakezu zure OBS nabigatzaile-iturburuaren ezarpenetan:
:root { --livechat-transparent: rgba(255 255 255 / 90%) !important; } Aurreko CSS zatian, jakina, kolorea edo gardentasuna alda ditzakezu, kolore-balioak egokituz.
Oharra: txataren koloreak guztiz pertsonaliza ditzakezu. Hau ez dago oraindik dokumentatuta, baina hau proba dezakezu: leiho modalean, markatu «erabili uneko gaiaren koloreak», eta ondoren saiatu URLko kolore-balioak eskuz aldatzen. CSS kolore-balio baliozkoak erabili behar dituzu, eta behar bezala URL kodetuta egon behar dute.
OBS panela Info Eginbide hau livechat osagarriaren 10.1.0 bertsioarekin dator. Warning Eginbide hau instantziako administratzaileek desgai dezakete.
OBSren “Nabigatzaile-panel pertsonalizatuak” erabil ditzakezu txata zure OBSn integratzeko igortzen ari zaren bitartean. Livechat osagarriak txatera sartzeko automatikoki identifikatzen zaituen iraupen luzeko token bat sortzeko modua eskaintzen du; beraz, ez duzu zure pasahitza OBSn sartu beharrik.
Horretarako, erabili “Partekatu txataren esteka” eginbidea, eta ireki “Panela” fitxa. Hortik, token berri bat sor dezakezu “+” botoia erabiliz.
Ondoren, kopiatu URLa, eta erabili zure OBSko “Docks / Custom browser docks” menua URL honekin panel bat gehitzeko.
Hori egin ondoren, zure kontuarekin txatera konektatutako panel berri bat izango duzu.
Tip Tokenak edozein txat-gelatara sartzeko balio dute. Ez duzu token bereizirik sortu behar zure gela bakoitzerako. Erabiliko den ezizena ere pertsonaliza dezakezu URLko n parametroa aldatuz.
Ez partekatu esteka hauek inorekin, zu zarela konektatzeko aukera emango bailieke.
Token bat arriskuan badago, edo jada behar ez bada, baliogabetu dezakezu.
Info Token hauek beste helburu batzuetarako erabil daitezke, zure kontura XMPP bot edo bezeroekin konektatzeko, adibidez. Eginbide hau ez dago oraindik dokumentatuta, ezta ofizialki onartuta ere. Beraz, erabili kontuz.
Hainbat txat nahastea zure zuzeneko igorpenean social_stream nabigatzaile-luzapena erabil dezakezu hainbat txat-iturburu (PeerTube, Twitch, Youtube, Facebook, …) nahasteko eta haien edukia zure zuzeneko igorpenean sartzeko. Osagarri honekiko bateragarritasuna azken bertsioetan gehitu zen.`,description:"Txataren edukia OBS erabiliz igortzeko dokumentazioa.",tags:[],title:"OBS",uri:"/peertube-plugin-livechat/eu/documentation/user/obs/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Instalazio-gida",content:`OHAR GARRANTZITSUA v6.0.0 bertsiotik, osagarri honek ez du Prosody instalaziorik behar.
Bertsio honen aurretik osagarri hau erabiltzen bazenuen eta Prosody eskuz instalatu bazenuen, Prosody desinstala dezakezu arriskurik gabe.
Prosody barnean zuen PeerTube docker irudi pertsonalizatua erabiltzen bazenuen, PeerTuberen irudi ofizialera itzul zaitezke.`,description:"Ohar garrantzitsuak bertsio zaharrago batetik eguneratzean.",tags:[],title:"6.0.0 baino zaharragoa den bertsio batetik eguneratzea",uri:"/peertube-plugin-livechat/eu/documentation/installation/upgrade_before_6.0.0/index.html"},{breadcrumb:"Peertube livechat > Lagundu",content:`Informazio orokorra Jakinarazi beti komunitateari lanean hasi aurretik (arazo-txosten berri bat sortuz, edo lehendik dagoen bat iruzkinduz). Horrela, bi pertsona gauza berean aritzea eta gatazkak saihesten dira.
Dokumentazio-lana main adarrean batu behar da.
Dokumentazioaren iturburu-kodea support/documentation/content karpetan dago.
Dokumentazioa Hugo erabiliz sortzen da. Zure ordenagailuan instalatu behar duzu zure lana aurreikusi nahi baduzu.
Hugoren gutxieneko bertsioa 0.121.0 da. 0.132.2 bertsioarekin probatu da.
Erabilitako gaia hugo-theme-relearn da. Haren dokumentazioa irakurri beharko zenuke dokumentazioa editatzen hasi aurretik.
Osagarriaren bertsio berri bat argitaratzen denean, edo dokumentazioa eguneratzen denean, osagarriaren mantentzaileek main adarra documentation adarrean batuko dute. Horrek GitHub eta GitLab kanalizazioak abiaraziko ditu, eta argitaratutako dokumentazioa eguneratuko du.
Itzulpenak Hizkuntza nagusia ingelesa da (en kodea).
support/documentation/content/en karpetak ingelesezko dokumentazio-fitxategiak baino ez ditu.
Dokumentazioa Weblate erabiliz itzultzen da (ikusi itzulpenaren dokumentazioa). Horretarako, po4a tresna erabiltzen dugu, orri honetan aurrerago ikusiko dugun bezala.
Gehitu hizkuntza berri bat support/documentation/config.toml fitxategian, kopiatu eta aldatu [Languages.fr] atala.
Itzulpenak osatu gabe badaude, ez du axola: falta diren kateetarako ingelesa erabiliko da.
Aurrebista Zure aldaketen aurrebista ikusteko, exekutatu hau besterik gabe:
hugo serve -s support/documentation/ Ondoren, ireki zure nabigatzailea helbide honetan: http://localhost:1313/peertube-plugin-livechat/. Orri hau automatikoki freskatuko da aldaketa bakoitzean.
Eguneratu lokalizazio-fitxategiak eta sortu dokumentazioaren itzulpenak Oraingoz, ingelesezko bertsioa baino ez duzu. Dokumentazioaren kateak eguneratzeko eta itzulpenak sortzeko, doc-translate.sh scripta exekutatu behar duzu.
Horretarako, ziurtatu po4a (>= 0.69 bertsioa) instalatuta duzula zure ordenagailuan.
Warning Linux banaketa batzuek (Debian Bullseye, adibidez) po4a-ren bertsio zaharregia dute. Ziurtatu bertsio bateragarri bat instalatzen duzula. Debian Bullseye erabiltzen baduzu, adibidez, Bookworm-en po4a.deb fitxategia deskarga dezakezu https://packages.debian.org helbidetik, eta eskuz instalatu.
Itzulpenak kudeatzeko, egin hau besterik gabe:
npm run doc:translate Ondoren, emaitzaren aurrebista ikus dezakezu hugo serve -s support/documentation/ erabiliz, eta hizkuntza-hautatzailea erabiliz.
Idatzi dokumentazioa Editatu support/documentation/content/en karpetako ingelesezko fitxategiak, besterik ez.
Ondoren, commit egin aurretik, exekutatu beti npm run doc:translate, ingelesezko fitxategietako aldaketak support/documentation/po/livechat.en.pot fitxategira zabal daitezen.
livechat_label kode laburra erabil dezakezu aplikazioaren kateak erabiltzeko. Ikusi hemen: Dokumentazioaren itzulpena.
Fitxategi bat itzul ez dadin eragotz daiteke, Yaml Front Matter atalean livechatnotranslation: true erabiliz. Ikusi hemen: Dokumentazioaren itzulpena.
Erabili livechatnotranslation aukera dokumentazio teknikorako. Ez dugu nahi dokumentazio teknikoa itzultzea, itzulpen oker batek eragin ditzakeen arazoak saihesteko.
Itzultzaileen lana errazteko, saihestu paragrafo luzeegiak egitea.
Oraingoz, ezin da Markdown taularik erabili: itzulpen-tresnek hautsi egingo lituzkete.
Warning Baliteke webeko beste leku batzuetan dokumentazio honetarako estekak egotea. Saiatu dokumentazio-orrien URLak ez aldatzen. Edo, gutxienez, jarri kokapen berrirako estekak aurreko URLan.
Eginbide berri bat argitaratzen denean, livechat_version_notice kode laburra erabil dezakezu eginbidea zein bertsiotatik dagoen erabilgarri adierazten duen informazio-koadro bat erakusteko. Kode labur honek bertsio-zenbakia hartzen du parametro gisa. Hona hemen adibide bat:
Info Eginbide hau livechat osagarriaren 12.0.0 bertsioarekin dator. Eta hugo eta/edo po4a erabili ezin baditut? Editatu ingelesezko markdown fitxategiak, besterik ez, eta zehaztu itzulpenak ezin dituzula eraiki zure Pull Requesta egitean.
Argitalpena Dokumentazioa automatikoki argitaratzen da, aldaketak documentation adarrean batu bezain laster.`,description:"Dokumentatu osagarria, edo itzuli dokumentazioa.",tags:[],title:"Dokumentazioa",uri:"/peertube-plugin-livechat/eu/contributing/document/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Administrazio-dokumentazioa > Erabilera aurreratua",content:`Hurrengoa Matterbridge osagarriarekin erabiltzeko tutorial batean oinarrituta dago: Matterbridge + Peertube
Baldintzak PeerTube plugin livechat 3.2.0 bertsioa edo berriagoa. Matterbridge 1.22.4 bertsioa edo berriagoa. Errazena PeerTube instantzia eta Matterbridge zerbitzari berean exekutatzea da.
Barneko konexioak soilik (oinarrizkoa) Gaitu bezerotik zerbitzarirako konexioak gaitu beharko duzu livechat osagarriaren ezarpenetan.
Horrek localhost-eko XMPP bezeroei Prosody XMPP zerbitzarira konektatzeko aukera emango die.
Baliteke lerro batzuk gehitu behar izatea zure /etc/hosts fitxategian:
127.0.0.1 anon.example.org room.example.org Ordeztu example.org zure instantziaren benetako domeinu-izenarekin. Ondoren, beheko Matterbridge konfigurazioarekin jarrai dezakezu.
Baimendu kanpoko konexioak (aurreratua) Lehenespenez, barneko Prosody XMPP zerbitzariak localhost-en (127.0.0.1) soilik entzuten du.
Livechat >= 10.1.0 bertsioetan, Client to server network interfaces izeneko aukera berri bat gehitu zen hori aldatu ahal izateko.
Entzun beharreko IPen zerrenda bat gehitzeko aukera ematen du, komaz bereizita (zuriuneak kenduko dira).
* ere erabil dezakezu IPv4 interfaze guztiak entzuteko, eta :: IPv6 guztietarako. Horrela, kanpotik atzi daiteke bezerotik zerbitzarirako interfazea.
Ondoren, C2S ataka ireki behar duzu zure suebakian (lehenespenez 52822, baina begiratu osagarriaren ezarpenak uneko balioa jakiteko), Internetetik atzitu ahal izateko. C2S konexioak zure Matterbridge zerbitzurako soilik erabili nahi badituzu, ataka honetarako sarbidea zure Matterbridge zerbitzariaren IPra mugatu beharko zenuke.
DNS erregistroak (A eta AAAA) ere gehitu behar dituzu anon.example.org eta room.example.org helbideetarako (ordeztu example.org zure benetako domeinu-izenarekin).
5222 (XMPP ataka estandarra) ez den beste ataka bat erabiltzen baduzu, xmpp-client SRV erregistroa ere ataka zuzenera ezarri behar duzu.
Matterbridge konfiguratzea 1.22.4 bertsioan, Matterbridgek XMPP konexio anonimoetarako euskarria gehitu zuen, barneko Prosodyra konektatzeko beharrezkoa dena.
Beraz, TOML konfigurazio-fitxategian jarri hau:
[xmpp.mypeertube] Anonymous=true Server="anon.example.org:52822" Muc="room.example.org" Nick="Matterbridge" RemoteNickFormat="[{PROTOCOL}] <{NICK}> " NoTLS=true Ordeztu example.org zure instantziaren benetako domeinu-izenarekin. Ordeztu 52822 benetako atakarekin, aldatu baduzu. mypeertube beste izen batekin ordez daiteke. peertube Nick gisa erabiliz gero, PeerTube ikonoa jarriko da gainjarritako mezuetan; gainjartzearen konfigurazioa aldatuz ere egin daiteke. NoTLS=true ezarpenak auto-sinatutako ziurtagiriak dituen zerbitzari batera konektatzeko aukera ematen du. Orain kontu hau pasabideei gehi diezaiekezu, eta livechat kanal jakinak zubitu.
Info Dokumentazio honek kontu anonimo bat erabiltzen du zubia txatera konektatzeko. Baina livechat v10.1.0 bertsiotik, iraupen luzeko autentifikazio-tokenak sortzeko modu berri bat dago, zure kontua erabiliz konektatzeko aukera ematen duena. OBS paneletarako erabiltzen da. Eginbide hau beste helburu batzuetarako erabiltzea ez dago dokumentatuta, ezta ofizialki onartuta ere oraingoz. Hala ere erabili nahi baduzu, token bat eska dezakezu /plugins/livechat/router/api/auth/tokens amaiera-puntua deituz. Beharrezko goiburuak eta eskaeraren gorputza lortzeko, begiratu zer gertatzen den OBS paneletarako token berri bat sortzen duzunean.`,description:"Matterbridge erabiltzea beste txat batzuekin zubia egiteko",tags:[],title:"Matterbridge erabiltzea",uri:"/peertube-plugin-livechat/eu/documentation/admin/advanced/matterbridge/index.html"},{breadcrumb:"Peertube livechat > Technical documentation",content:`The livechat plugin stores some data on the server, in the /var/www/peertube/storage/plugins/data/peertube-plugin-livechat/ folder. This page describes these data.
prosody The prosody folder is used by the Prosody XMPP server to store its data and logs.
prosodyAppImage This plugin uses the Prosoxy XMPP server in background. This server code is embedded as an AppImage.
When the plugin starts, it deflate this AppImage in the prosodyAppImage folder.
serverInfos To handle federation between Peertube instances, the plugin needs to store some information concerning remote instances (available protocols, …).
The plugin stores these data in the serverInfos/instance_uri folder (where instance_uri is replaced by the instance uri).
In each instance’s folder, there can be these files:
last-update: json file containing the timestamp of the last information update. So we can avoid refreshing too often. ws-s2s: if the server allows XMPP S2S Websocket connections, here are the endpoint information s2s: if the server allows direct XMPP S2S connections, here are the port and url information videoInfos To handle federation the plugin needs to store some information about remote videos.
So, each time we open a new remote chat, a file videoInfos/remote/instance_uri/video_uuid.json is created (where instance_uri is the origin instance uri, and video_uuid is the video uuid).
This JSON files contain some data about the remote chat (is it enabled, are anonymous users authorized, which protocol can we use, …). These data can then be read by the Prosody server to connect to the remote chat.
Moreover, when the current instance builds such data for local videos, it stores it in videoInfos/local/video_uuid.json (where video_uuid is the video uuid).
channelConfigurationOptions The channelConfigurationOptions folder contains JSON files describing channels advanced configuration. Filenames are like 1.json where 1 is the channel id. The content of the files are similar to the content sent by the front-end when saving these configuration.
room-channel/muc_domain.json Some parts of the plugin need a quick way to get the channel id from the room Jabber ID, or the all room Jabber ID from a channel id. We won’t use SQL queries, because we only want such information for video that have a chatroom.
So we will store in the room-channel/muc_domain.json file (where muc_domain is the current MUC domain, something like room.instance.tld) a JSON object representing these relations).
In the JSON object, keys are the channel ID (as string), values are arrays of strings representing the rooms JIDs local part (without the MUC domain).
When a chatroom is created, the corresponding entry will be added.
Here is a sample file:
{ "1": [ "8df24108-6e70-4fc8-b1cc-f2db7fcdd535" ] }This file is loaded at the plugin startup into an object that can manipulate these data.
So we can easily list all rooms for a given channel id or get the channel id for a room JID (Jabber ID).
Note: we include the MUC domain (room.instance.tld) in the filename in case the instance domain changes. In such case, existing rooms could get lost, and we want a way to ignore them to avoid gettings errors.
Note: there could be some inconsistencies, when video or rooms are deleted. The code must take this into account, and always double check room or channel existence. There will be some cleaning batch, to delete deprecated files.
bot/muc_domain The bot/muc_domain (where muc_domain is the current MUC domain) folder contains configuration files that are read by the moderation bot. This bot uses the xmppjs-chat-bot package.
Note: we include the MUC domain (room.instance.tld) in the dirname in case the instance domain changes. In such case, existing rooms could get lost, and we want a way to ignore them to avoid gettings errors.
bot/muc_domain/moderation.json The bot/muc_domain/moderation.json file contains the moderation bot global configuration. This bot uses the xmppjs-chat-bot package, see it’s README file for more information.
Note: this includes the bot username and password. Don’t let it leak.
bot/muc_domain/rooms The bot/muc_domain/rooms folder contains room configuration files. See the xmppjs-chat-bot package help for more information.
emojis/channel The emojis/channel folder contains custom emojis definitions for channels.
For example, the channel 1 will contain:
emojis/channel/1/definition.json: the JSON file containing the emojis definitions emojis/channel/1/files/42.png: N image files (png, jpg, …), using numbers as filenames. tokens The tokens folder contains long term token to connect to the chat. See the LivechatProsodyAuth class for more information.`,description:"Data files and folders used on the server",tags:[],title:"Plugin storage",uri:"/peertube-plugin-livechat/eu/technical/data/index.html"},{breadcrumb:"Peertube livechat",content:`Laguntzeko interesa duzu? Bikain!
Jokabide-kodeaContributor Covenant jokabide-kodea
ItzuliItzuli osagarria
Eman zure iritziaEman zure iritzia
GaratuGaratu
DokumentazioaDokumentatu osagarria, edo itzuli dokumentazioa.`,description:"Lagundu",tags:[],title:"Lagundu",uri:"/peertube-plugin-livechat/eu/contributing/index.html"},{breadcrumb:"Peertube livechat > Technical documentation",content:`The livechat plugin includes a “slow mode” feature, to rate limit the number of messages that a user can send to a given MUC room. At time of writing, there were no XEP to describe such feature. Please find below a XEP draft, that will be submitted for review.
Warning Work In Progress, this page is not done yet. For an updated version of this document, you can check the draft XEP XMP file.
XEP: MUC Slow Mode Abstract: This specification describes a way to rate limit messages a single user can send to a MUC room, from the room configuration to the server and client handling of such a feature.
Author: John Livingston
1. Introduction There are some contexts in which you want to be able to rate limit MUC messages. This could have multiple motivations: avoid flooding, garantee a better readability of the room when there are hundreds of active users, …
This specification propose a new option to MUC rooms, allowing room owners to fix a duration that users MUST wait between two messages. We will also specify how the server MUST reject messages send too quickly, and how clients SHOULD handle this feature (by preventing users to send messages without waiting the delay to be over).
2. Terminology Clients: the client software used by end-users to join MUC rooms.
Moderator: A room role that is usually associated with room admins but that can be granted to non-admins.
MUC: The multi-user chat protocol for text-based conferencing.
Participant: An occupant who does not have admin status; in a moderated room, a participant is further defined as having voice (in contrast to a visitor). A participant has a role of “participant”.
Role: A temporary position or privilege level within a room, distinct from a user’s long-lived affiliation with the room; the possible roles are “moderator”, “participant”, and “visitor” (it is also possible to have no defined role). A role lasts only for the duration of an occupant’s visit to a room. See XEP-0045.
Room administrator: A user empowered by the room owner to perform administrative functions such as banning users; however, a room administrator is not allowed to change the room configuration or to destroy the room. An admin has an affiliation of “admin”. See XEP-0045.
Room owner: users that have special access to a room, and that can edit room configuration. See XEP-0045 - Owner Use Cases.
Service Discovery Extensions: XEP-0128: Service Discovery Extensions.
Slow Mode: feature allowing to rate limit user messages in a MUC room.
Slow Mode duration: when the Slow Mode feature is active, specifies the duration, in seconds, users must wait between two text messages.
3. Requirements This document addresses the following requirements:
How to allow room owners to enable and configure the feature by editing the MUC room discovery information. How to enable and configure the feature without allowing room owners to change the configuration. How the server MUST reject messages that does not respect the parameters. How clients SHOULD handle rooms with such feature enabled. 4. MUC configuration 4.1 Activating Slow Mode in the MUC Room configuration Your implementation MAY allow the Slow Mode feature to be set room by room, by its owners.
If room owners can configure the Slow Mode feature, the server MUST add a muc#roomconfig_slow_mode_duration field in the room configuration form.
This field MUST have its type equal to text-single.
This field SHOULD use Data Forms Validation, having its datatype equal to xs:integer.
The value of the field MUST be a positive integer, so you MUST add a range validation, as described in RFC-0122.
0 value means that the slow mode is disabled for this room. Any positive value is the duration, in seconds, users must wait between two messages.
Here is an example of response the server could send when a client is querying room configuration form:
<iq from='coven@chat.shakespeare.lit' id='config1' to='crone1@shakespeare.lit/desktop' type='result'> <query xmlns='http://jabber.org/protocol/muc#owner'> <x xmlns='jabber:x:data' type='form'> <title>Configuration for "coven" Room</title> <instructions> Complete this form to modify the configuration of your room. </instructions> <field type='hidden' var='FORM_TYPE'> <value>http://jabber.org/protocol/muc#roomconfig</value> </field> <field var='muc#roomconfig_slow_mode_duration' type='text-single' label='Slow Mode (0=disabled, any positive integer= users can send a message every X seconds.)' > <validate xmlns='http://jabber.org/protocol/xdata-validate' datatype='xs:integer'> <range min='0'/> </validate> <value>20</value> </field> <!-- and any other field... --> </x> </query> </iq>If the configuration is changed, the server SHOULD send a status code 104, as specified in XEP-0045 - Notification of configuration changes.
4.2 Client discovering The feature can be enabled on a room:
by the room owner, if your implementation allow them to set this option by a server-wide parameter In other words: you can enable this feature, without adding the field in the room configuration form. This allows for example server admins to apply a rate limit server-wide, or to set the slow mode programmatically on any wanted criteria (number of users in the room, current server load, room context, …).
In any case, to allow clients to discover that the feature is active, the server MUST respond on room information queries by adding a muc#roominfo_slow_mode_duration field. This field type MUST be text-single, and its value MUST be a positive integer.
0 value means that the slow mode is disabled for this room. Any positive value is the duration, in seconds, users must wait between two messages. Any invalid (non-positive integer) value sent by the server MUST be considered as equal to 0 (in case of a bad implementation).
Here is an example of response the server could send when a client is querying room information:
<iq from='coven@chat.shakespeare.lit' id='ik3vs715' to='hag66@shakespeare.lit/pda' type='result'> <query xmlns='http://jabber.org/protocol/disco#info'> <identity category='conference' name='The place to be' type='text'/> <feature var='http://jabber.org/protocol/muc'/> <x xmlns='jabber:x:data' type='result'> <field var='FORM_TYPE' type='hidden'> <value>http://jabber.org/protocol/muc#roominfo</value> </field> <field var='muc#roominfo_slow_mode_duration' type='text-single'> <value>2</value> </field> <!-- and any other field... --> </x> </query> </iq>If the slow mode duration has changed (either because the room configuration was modified, or because a server parameter has changed), the server SHOULD send a status code 104, as specified in XEP-0045 - Notification of configuration changes.
5. Server-side rate limiting When the Slow Mode is enabled, server MUST NOT accept two consecutive messages from the same user, to the same room, until the slow mode duration has elapsed. Only messages containing at least one <body/> element must be taking into account (to avoid counting chatstate messages for example).
Room administrators and owners MUST NOT be rate limited.
If a user bypass the limit, the server MUST reply an error stanza, that respects RFC 6120, especially:
error_type MUST be wait, as described in RFC 6120 - Stanzas error - Syntax, error_condition MUST be policy-violation, as described in RFC 6120 - Stanzas error - Defined Stream Error Conditions, the stanza SHOULD contain a <text> element explaining why the message was rejected, and this message SHOULD mention the slow mode duration so that user can understand why they can’t post their message. Here is an example or error stanza:
<message xmlns="jabber:client" type="error" to="crone1@shakespeare.lit/desktop" id="528df978-aa6b-422a-b987-056a810c4733" from="coven@chat.shakespeare.lit" > <error type="wait"> <policy-violation xmlns="urn:ietf:params:xml:ns:xmpp-stanzas" /> <text xmlns="urn:ietf:params:xml:ns:xmpp-stanzas"> You have exceeded the limit imposed by the slow mode in this room. You have to wait 2 seconds between messages. Please try again later </text> </error> </message>6. Client handling When a participant joins a room, the client SHOULD request room information as described in section “4.2 Client discovering”, and look for the muc#roominfo_slow_mode_duration field.
If this field is present, and contains a valid strictly positive integer value, the client SHOULD display an information somewhere, to tell users that there is a slow mode limitation that applies to this room. This information MAY also be displayed to users for which the rate limit does not apply (administrators, owners, …).
Moreover, each time a participant sends a text message, the client SHOULD prevent the user to send another message before the timeout is passed. This MAY be done either by disabling the input field, or the submit button. If the user has at least the administrator acces level, the client SHOULD NOT disable the input field or the submit button.
To avoid some frustrating behaviour, in case there is some lag on the server for example, the client MAY start counting time after receiving the message echo. Indeed, if the first message is processed with some delay by the server, it could consider that the duration is not passed yet when receiving the next one.
7. Security Considerations As a same user can join a room with multiple sessions and/or nicknames, the server MUST use the appropriate key to identify the account, and apply the same limits to all user’s sessions.
Appendices Appendix A: Document information TO BE DONE
Appendix B: Author Information John Livingston
Website: https://www.john-livingston.fr
Appendix C: Legal Notices TO BE DONE
Appendix D: Relation to XMPP The Extensible Messaging and Presence Protocol (XMPP) is defined in the XMPP Core (RFC 6120) and XMPP IM (RFC 6121) specifications contributed by the XMPP Standards Foundation to the Internet Standards Process, which is managed by the Internet Engineering Task Force in accordance with RFC 2026. Any protocol defined in this document has been developed outside the Internet Standards Process and is to be understood as an extension to XMPP rather than as an evolution, development, or modification of XMPP itself.
Appendix E: Discussion Venue TO BE DONE
Appendix F: Requirements Conformance The following requirements keywords as used in this document are to be interpreted as described in RFC 2119: “MUST”, “SHALL”, “REQUIRED”; “MUST NOT”, “SHALL NOT”; “SHOULD”, “RECOMMENDED”; “SHOULD NOT”, “NOT RECOMMENDED”; “MAY”, “OPTIONAL”.`,description:"MUC Slow mode XEP",tags:[],title:"MUC Slow mode",uri:"/peertube-plugin-livechat/eu/technical/slow_mode/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Erabiltzaile-dokumentazioa",content:`Txat-osagarri hau XMPP protokoloan oinarritzen da (Jabber izenez ere ezaguna). Beraz, txatetara konekta daiteke XMPP bezero-softwarea erabiliz. Hori erabilgarria izan daiteke, adibidez, moderazio-eragiketak errazteko.
Info Orri honetan deskribatutako eginbideak zure PeerTube instantziako administratzaileek gaitu eta konfiguratu behar dituzte. Beraz, baliteke haietarako sarbiderik ez izatea.
Hasi saioa zure PeerTube kontuan Warning Eginbide hau ez dago oraindik erabilgarri, eta osagarriaren etorkizuneko bertsio batean etorriko da.
Kanpoko XMPP kontu bat erabiliz konektatzea Eginbide hau zure instantzian gaituta badago, PeerTube txatetara konekta zaitezke edozein XMPP kontu erabiliz.
Sartu nahi duzun gelaren helbidea lortzeko, txataren gainean dagoen “partekatu txata” botoia erabil dezakezu:
Info Lehenespenez, partekatzeko botoia bideoaren jabeak eta instantziako administratzaile/moderatzaileek soilik ikusten dute. Hala ere, administratzaileek botoi hau guztiei erakustea erabaki dezakete.
Ondoren, aukeratu “Konektatu XMPP erabiliz”:
Ondoren, “ireki” aukeran klik egin besterik ez duzu egin behar, edo txat-gelaren helbidea kopiatu eta itsatsi zure XMPP bezeroan (“gela batera sartu” eginbidea erabiliz).`,description:"Konektatu txatera XMPP bezero bat erabiliz",tags:[],title:"XMPP bezeroak",uri:"/peertube-plugin-livechat/eu/documentation/user/xmpp_clients/index.html"},{breadcrumb:"Peertube livechat > Technical documentation",content:`The poll system relies on two thinks:
mod_muc_polls Prosody module on the backend polls Converse plugin on the frontend Backend mod_muc_polls is a Prosody modules that implements polls in MUC. This module could be used on any Prosody server, and has no code specific to the livechat plugin.
The way this module works could be standardized one day, by writing a XEP.
Poll creation This module adds the http://jabber.org/protocol/muc#x-poll disco features on muc-disco#info.
Room’s owner and admin can retrieve a http://jabber.org/protocol/muc#x-poll form by sending the relevant iq query. This forms contains relevant fields (the poll question, the duration, choices, …). Once the form submitted, a new poll is created. Any previous existing poll will end (if not already ended).
The current poll is stored in room._data.current_poll.
For now, any ended poll is not kept.
Poll starts When a poll is started, a groupchat message is broadcasted in the MUC room. This message is sent in the name of the poll creator (same from, same occupant-id). This message contains the question, the different choices, and some instructions (in english).
This message also contains some specific XML tags. These tags could be use by any compatible client to display the poll as they want.
Here an Example of this start message:
<message id='25Plgjj2TdemFuomNuKZ9bxRQFLbiVHwc8_4' to='root@p1.localhost/converse.js-117702469' xmlns='jabber:client' from='5dd144b2-3c24-4cbc-a34e-143e951ecf50@room.p1.localhost/Root' type='groupchat'> <body>The poll question 1: Choice 1 label 2: Choice 2 label Send a message with an exclamation mark followed by your choice number to vote. Example: !1 </body> <occupant-id id='yoXY0/DaHd03MpGsc+ayjEFZ5UIWt6JmrxC+6HPz4qM=' xmlns='urn:xmpp:occupant-id:0'/> <x-poll id='_eZQ4j4YLHTK' xmlns='http://jabber.org/protocol/muc#x-poll-message' end='1720177157' votes='0'> <x-poll-question>The poll question</x-poll-question> <x-poll-choice choice='1' votes='0'>Choice 1 label</x-poll-choice> <x-poll-choice choice='2' votes='0'>Choice 2 label</x-poll-choice> </x-poll> <stanza-id xmlns='urn:xmpp:sid:0' id='dOASuopT9kW5OgAKvhZo0Irm' by='5dd144b2-3c24-4cbc-a34e-143e951ecf50@room.p1.localhost'/> </message>Note: the end attribute is the poll end date timestamp. The votes attributes are the number of votes (total on x-poll and per choice on each x-poll-choice tag). The choice attribute is the key to use to vote for this choice (choice='1' can by voted by sending !1).
Poll votes Users can then vote by sending messages in the room, using the format “!1”.
These groupchat messages will be intercepted by the module, and counted as votes.
If the “anonymous votes” feature is enabled, vote will be taken into account, but the message will be bounced with an error saying: “Your vote is taken into account. Votes are anonymous, they will not be shown to other participants.”
This means that you can vote with any XMPP clients!
If an occupant votes multiple times, their vote will be updated.
If an occupant is muted (has visitor role), votes won’t be counted.
When there are new votes, messages are broadcated so that compatible clients can update the current vote progress. These messages are debounced: the module waits 5 seconds after a vote to send the update message, and only send one for all votes that were done in those 5 seconds. These messages are groupchat message without body, and with some specific urn:xmpp:hints. They contains the x-poll tag with same meta data as above. The message is also sent as the poll creator (from and occupant-id).
Here is an example:
<message id='jm9dsXD73eXxlAP2M4dOhay7oXBlQb91LVBf' to='root@p1.localhost/converse.js-117702469' xmlns='jabber:client' from='5dd144b2-3c24-4cbc-a34e-143e951ecf50@room.p1.localhost/Root' type='groupchat'> <occupant-id id='yoXY0/DaHd03MpGsc+ayjEFZ5UIWt6JmrxC+6HPz4qM=' xmlns='urn:xmpp:occupant-id:0'/> <no-copy xmlns='urn:xmpp:hints'/> <no-store xmlns='urn:xmpp:hints'/> <no-permanent-store xmlns='urn:xmpp:hints'/> <x-poll id='06yCKW_hoZSx' xmlns='http://jabber.org/protocol/muc#x-poll-message' end='1720177925' votes='1'> <x-poll-question>The poll question</x-poll-question> <x-poll-choice choice='1' votes='1'>Choice 1 label</x-poll-choice> <x-poll-choice choice='2' votes='0'>Choice 2 label</x-poll-choice> </x-poll> </message>Note: Standards XMPP clients won’t be able to show the progress.
When a user joins the MUC, a similar message will be sent to this user (and this user only, to the new occupant session to be more specific). This is done so that any compatible client can immediatly show the poll.
Note: clients should ignored x-poll data from archived messages, and only consider data coming from unarchived messages. Otherwise they could show some outdated data.
Poll end When the poll ends, a new groupchat message is broadcasted in the room.
Here is an example:
<message id='GVqv1YcwI0GZb0myKhmtEqRa9fvWlCbDdF7R' to='root@p1.localhost/converse.js-117702469' xmlns='jabber:client' from='5dd144b2-3c24-4cbc-a34e-143e951ecf50@room.p1.localhost/Root' type='groupchat'> <body>The poll question This poll is now over. 1: Choice 1 label 2: Choice 2 label </body> <occupant-id id='yoXY0/DaHd03MpGsc+ayjEFZ5UIWt6JmrxC+6HPz4qM=' xmlns='urn:xmpp:occupant-id:0'/> <x-poll id='_eZQ4j4YLHTK' votes='5' xmlns='http://jabber.org/protocol/muc#x-poll-message' end='1720177157' over='' > <x-poll-question>The poll question</x-poll-question> <x-poll-choice choice='1' votes='3'>Choice 1 label</x-poll-choice> <x-poll-choice choice='2' votes='2'>Choice 2 label</x-poll-choice> </x-poll> <stanza-id xmlns='urn:xmpp:sid:0' id='CwiijSxawB8QOP4NN-Li6jP0' by='5dd144b2-3c24-4cbc-a34e-143e951ecf50@room.p1.localhost'/> </message>Please note the over attributes that indicated that the poll is over.
If users are voting just after the poll ends (less than 30 seconds after the poll end), and the vote is anonymous, their votes will be bounced, to avoid leaking votes for late users.
Security Following tags will be stripped of any incoming groupchat message: x-poll, x-poll-question, x-poll-choice. This is to avoid any poll spoofing.
Frontend The poll Converse plugin does multiple things.
It checks for the http://jabber.org/protocol/muc#x-poll disco feature to show the “create poll” button.
It uses standards XMPP forms to get the poll creation form and submit it.
It uses the parseMUCMessage hook to check if messages have x-poll data.
If so, and if message are not archived, it creates or updates the poll banner.
When clicking on a choice in the banner, it just sends a message in the chat ("!1" for example).
As the backend does no localization, it also translate on the fly the english sentences coming from the backend (in the form definition, in poll start/end message, and in bounce/error messages).`,description:"Polls technical documentation",tags:[],title:"Inkestak",uri:"/peertube-plugin-livechat/eu/technical/polls/index.html"},{breadcrumb:"Peertube livechat > Technical documentation",content:`You can set terms & conditions on the instance level (called “global terms”), or at the streamers’ channels level (called “muc terms”, as it is related to muc rooms).
Backend The mod_muc_peertubelivechat_terms prosody modules handles the terms configuration.
It has a configuration option for the global terms. It also adds muc terms in the room data.
When a new occupant session is opened, this modules sends them messages containing the global and muc terms (if set).
Here is an example of sent messages:
<message xmlns="jabber:client" id="_iRSEs061gi5GBjF7zGh7f-M" type="groupchat" to="root@p1.localhost/QH1H89H1" from="8df24108-6e70-4fc8-b1cc-f2db7fcdd535@room.p1.localhost/Peertube"> <body>The global terms.</body> <x-livechat-terms type="global" /> <delay xmlns="urn:xmpp:delay" stamp="2024-06-25T11:02:25Z" /> <stanza-id by="8df24108-6e70-4fc8-b1cc-f2db7fcdd535@room.p1.localhost" xmlns="urn:xmpp:sid:0" id="InoL5fonvOoR8X9gOlAYsz_N" /> <no-copy xmlns='urn:xmpp:hints'/> <no-store xmlns='urn:xmpp:hints'/> <no-permanent-store xmlns='urn:xmpp:hints'/> </message> <message xmlns="jabber:client" id="_iRSEs061gi5GBjF7zGh7f-M" type="groupchat" to="root@p1.localhost/QH1H89H1" from="8df24108-6e70-4fc8-b1cc-f2db7fcdd535@room.p1.localhost/Peertube"> <body>The muc terms.</body> <x-livechat-terms type="muc" /> <delay xmlns="urn:xmpp:delay" stamp="2024-06-25T11:02:25Z" /> <stanza-id by="8df24108-6e70-4fc8-b1cc-f2db7fcdd535@room.p1.localhost" xmlns="urn:xmpp:sid:0" id="InoL5fonvOoR8X9gOlAYsz_N" /> <no-copy xmlns='urn:xmpp:hints'/> <no-store xmlns='urn:xmpp:hints'/> <no-permanent-store xmlns='urn:xmpp:hints'/> </message>Notice the x-livechat-terms tag.
Standard XMPP clients will show these messages as standard message.
Message are sent from a “service nickname”: this occupant does not exist. The service nickname is an option of the module (livechat use “Peertube”, hard coded for now). This nickname is reserved, no-one can spoof it (the module will bounce any request to use this nickname). We must do so, because without nickname, some XMPP clients won’t show the messages (tested with Gajim).
We also add a delay tag, to trick the moderation bot (see comments in code). This also ensure clients will not drop the message because there is no occupant with this name.
We also add some urn:xmpp:hints to avoid storing or copying these messages.
When muc terms are updated, the new terms will be broadcasted.
To avoid anyone spoofing terms & conditions, incoming message stanza are filtered, and any x-livechat-terms tag will be removed.
Message history is disabled for message containing the x-livechat-terms, so that messages broadcasted when the terms change are not stored by muc_mam modume (“Message Archiving Management”).
Frontend For standard XMPP clients, terms will be shown as delayed messages.
For the livechat frontend, there is a livechat-converse-terms Converse plugin that will intercept these messages, and prevent them to be shown in the chat history.
It will also create infobox at the top of the chat to display the terms content. If muc terms are updated, the new terms will be shown.
Users can hide the terms. To remember that a user has already hidden the terms, we store the content in localStorage. We will only show terms again if the content in this localStorage changes. We do so for both global terms and muc terms, in two separate localStorage keys. The keys in localstorage does not depends on the room JID or the origin peertube instance. This means that message will be shown again:
if terms are modified if the user switch to another channel if the user switch to a video from a different peertube instance `,description:"Terms&Conditions implementation",tags:[],title:"Terms&Conditions",uri:"/peertube-plugin-livechat/eu/technical/terms/index.html"},{breadcrumb:"Peertube livechat",content:`Eginbide berrien eskaerak, akatsak, edo osagarria konfiguratzeko zailtasunak badituzu, GitHubeko arazo-jarraipena erabil dezakezu. Ahal bada, saiatu ingelesez edo frantsesez idazten.
Datozen eginbideen bide-orriari begirada bat emateko, ikusi:
GitHub proiektu hau. GitHubeko mugarriak. Web-diseinatzailea edo ConverseJS/Prosody/XMPP aditua bazara, eta osagarri hau hobetzen lagundu nahi baduzu, ongi etorria zara.`,description:"Akatsen jarraipena / Eginbide berrien eskaerak",tags:[],title:"Akatsen jarraipena eta eginbide berriak",uri:"/peertube-plugin-livechat/eu/issues/index.html"},{breadcrumb:"Peertube livechat > Technical documentation",content:`The livechat plugin includes a Task Application. The present document describes how this is implemented.
Basics This features relies on XEP-0060: Publish-Subscribe. This XEP provide a way to store and retrieve items, and to receive push notifications when an item is created/deleted/modified.
There is a Prosody Module, mod_pubsub_peertubelivechat, to implement some specific use of the pubsub mechanism.
This module is also used for Moderator Notes.
We use the JID+NodeID addressing to specify some nodes related to each MUC room. The JID is the MUC room JID, the NodeID is functionnality we want to address.
This modules implement the “livechat-tasks” node, to handle tasks and task lists.
The “livechat-tasks” node contains two type of objects: Task and TaskList (XML Namespaces: urn:peertube-plugin-livechat:tasklist and urn:peertube-plugin-livechat:task). Tasks have an attribute containing their task list id.
On the front-end, we have the livechat-converse-tasks plugin for ConverseJS.
Workflow Here is the basic workflow used to subscribe to tasks/task-lists, and receive existing items.
the browsers connect to the chat, and ConverseJS uses the XMPP discovery to get the room features. mod_pubsub_peertubelivechat declares two features: urn:peertube-plugin-livechat:tasklist and urn:peertube-plugin-livechat:task. the browsers detect these feature, and checks that the user has admin or owner affiliation on the MUC component. if not, won’t display the Task Application, and stops here. if yes, we will continue: display the Task Application. Create a new PubSubManager object, that will subscribe to the pubsub node. The backend receives the subscription request, test user rights (must be owner/admin on the MUC), and adds the user to the subscribers. Note: a user with multiple browsers tabs will send multiple subscription requests, but this is not an issue. If the node did not exist, the backend automatically created it, and use the MUC name to create a first task-list with that name. Once subscribed, the frontend will request all current entries. The backend tests rights, and send all node entries. On the frontend, the PubSubManager handles the response by dispatching received items to the correct frontend component. Note: on the backend side, we subscribe all users with the “publisher” affiliation level. This allows them to publish items, but not change the node configuration.
Here is the worflow to create/modify/delete items:
the frontend send a publish request. backend checks rights. backend sends notifications to all subscribers, including the current users. On the front-end PubSubManager receives the notification, and dispatch it to the relevant component. Unsubscribing When users leaves a MUC room, they are automatically unsubscribed from the “livechat-tasks” node related to this room.
When users lose the owner/admin affiliation, they are removed from the “livechat-tasks” node subscriptions.
Items Here we describes the content of node items.
Zeregin-zerrendak Item tag: tasklist XML Namespace: urn:peertube-plugin-livechat:tasklist item childs: name: the text content is the task list name Example: here is an example of IQ stanza to create a task-list item.
<iq from="user@example.com" id="45cf7543-67bf-4d03-bb5d-a55038a0512a:sendIQ" to="035fcc4b-072f-4827-b296-6998b04e3456@room.example.com" type="set" xmlns="jabber:client" > <pubsub xmlns="http://jabber.org/protocol/pubsub"> <publish node="livechat-tasks"> <item> <tasklist xmlns="urn:peertube-plugin-livechat:tasklist"> <name>Task List Name</name> </tasklist> </item> </publish> </pubsub> </iq>Zereginak Item tag: task XML Namespace: urn:peertube-plugin-livechat:task item attributes: done: if present and equal to “true”, means that the task is done list: the list id order: the order of the task in the task list item childs: name: the text content is the task name description: the text content is the task description Example: here is an example of IQ stanza to create a task-list item.
<iq from="user@example.com" id="9fd9a162-1b6c-4b38-a2a1-2485b34f0d8d:sendIQ" to="035fcc4b-072f-4827-b296-6998b04e3456@room.example.com" type="set" xmlns="jabber:client" > <pubsub xmlns="http://jabber.org/protocol/pubsub"> <publish node="livechat-tasks"> <item> <task list="8302c024-c16e-4fbd-aca7-c94cdb2025de" order="0" done="true" xmlns="urn:peertube-plugin-livechat:task" > <name>The task name</name> <description>here is the description</description> </task> </item> </publish> </pubsub> </iq>Note: in the above example, we added done="true" just for the example. Don’t add the attribute if you want not the task to be marked as done (or if you want to undone the task).`,description:"Task Application technical overview",tags:[],title:"Tasks overview",uri:"/peertube-plugin-livechat/eu/technical/tasks/index.html"},{breadcrumb:"Peertube livechat > Technical documentation",content:`The livechat plugin includes a Moderation Notes Application. The present document describes how this is implemented.
Basics This features relies on XEP-0060: Publish-Subscribe. This XEP provide a way to store and retrieve items, and to receive push notifications when an item is created/deleted/modified.
There is a Prosody Module, mod_pubsub_peertubelivechat, to implement some specific use of the pubsub mechanism.
This module is also used for Tasks.
We use the JID+NodeID addressing to specify some nodes related to each MUC room. The JID is the MUC room JID, the NodeID is functionnality we want to address.
This modules implement the “livechat-notes” node, to handle moderator notes.
The “livechat-notes” node contains one type of objects: Note (XML Namespaces: urn:peertube-plugin-livechat:note).
On the front-end, we have the livechat-converse-notes plugin for ConverseJS.
Workflow / Unsubscribing This is basically the same as for Tasks.
Items Here we describes the content of note items.
Item tag: note XML Namespace: urn:peertube-plugin-livechat:note item attributes: order: the order of the note in the note list item childs: description: the text content of the note note-about: an optional tag, if the note is associated to a participant The note-about tag, if present, has following structure:
Item tag: note-about XML Namespace: none item attributes: jid: the JID of the occupant nick the nick of the occupant, at time of note creation item childs: occupant-id: see XEP-0421. Example:
<iq from="user@example.com" id="64da7e38-4dd5-4f55-b46f-297232232971:sendIQ" to="035fcc4b-072f-4827-b296-6998b04e3456@room.example.com" type="set" xmlns="jabber:client"> <pubsub xmlns="http://jabber.org/protocol/pubsub"> <publish node="livechat-notes"> <item id="8ab78df9-a7b9-4315-943d-c340935482af"> <note order="11" xmlns="urn:peertube-plugin-livechat:note" > <description>Some text.</description> <note-about jid="khkecy3nkddwxdllgzdub-dv@anon.p1.localhost" nick="Mickey" > <occupant-id id="ga4mR2IKEvRKuzN1gJYVafCTbY1gNvgNvNReqdVKexI=" xmlns="urn:xmpp:occupant-id:0" /> </note-about> </note> </item> </publish> </pubsub> </iq>`,description:"Moderator Notes Application technical overview",tags:[],title:"Moderator notes overview",uri:"/peertube-plugin-livechat/eu/technical/moderation_notes/index.html"},{breadcrumb:"Peertube livechat",content:` Source codeSource code organization
Third partyDisplaying the livechat with 3rd party software.
Plugin storageData files and folders used on the server
MUC Slow modeMUC Slow mode XEP
InkestakPolls technical documentation
Terms&ConditionsTerms&Conditions implementation
Tasks overviewTask Application technical overview
Moderator notes overviewModerator Notes Application technical overview`,description:"Technical documentation",tags:[],title:"Technical documentation",uri:"/peertube-plugin-livechat/eu/technical/index.html"},{breadcrumb:"Peertube livechat",content:`Galderarik baduzu, edo osagarri honi buruz hitz egin nahi baduzu, XMPP gela honetara sar zaitezke edozein Jabber bezerorekin: plugin-livechat-support@room.im.yiny.org.
Proiektua ekonomikoki lagundu nahi baduzu, nirekin harremanetan jar zaitezke git.[at].john-livingston.fr helbidera idatziz, edo ikusi nire Liberapay profila.`,description:"Jarri harremanetan egilearekin",tags:[],title:"Jarri nirekin harremanetan",uri:"/peertube-plugin-livechat/eu/contact/index.html"},{breadcrumb:"Peertube livechat",content:`package.json, COPYRIGHT eta LICENSE fitxategiek software honen eta haren mendekotasunen lizentzia-informazioa dute.
Osagarria John Livingston-ek mantentzen du.
Eskerrik asko David Revoyri PeerTuberen maskotan, Sepian, egindako lanagatik. Pertsonaiaren diseinua CC-By lizentziapean dago, eta osagarri honetako logo eta abatar batzuk sortzeko erabilitako SVG fitxategiak GPLv3.0 lizentziapean. PNG fitxategiak CC-By lizentziapean daude, eta hauetatik datoz: Sepia abatar-sortzailea, katu-abatarren sortzailea, txori-abatarren sortzailea, fenek/mobilizon abatarren sortzailea eta abatar abstraktuen sortzailea.
Eskerrik asko Framasofti PeerTube posible egiteagatik, laguntza ekonomikoagatik, eta proiektuaren itzulpenak beren Weblate instantzian ostatatzeagatik.
Eskerrik asko ritimo-ri laguntza ekonomikoagatik.
Eskerrik asko Code Lutin-i eta Rétribution Copie Publique-ri laguntza ekonomikoagatik.
Eskerrik asko NlNet-i eta NGI0 Entrust funtsari laguntza ekonomikoagatik.
Eskerrik asko Octopuce-ri laguntza ekonomikoagatik.
Eta eskerrik asko nire Liberapay orriaren bidez dohaintza egin duten laguntzaile guztiei.`,description:"Osagarriaren kredituak",tags:[],title:"Kredituak",uri:"/peertube-plugin-livechat/eu/credits/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Erabiltzaile-dokumentazioa > Igorleentzat",content:`Txata gaitzea zure zuzeneko igorpenetarako Warning Instantziako administratzaileek txata kasu jakin batzuetan desgaitzea edo gaitzea aukera dezakete. Atal honetako informazioa kasu lehenetsian soilik da egia.
PeerTube zuzeneko bat sortzen edo aldatzen duzunean, “osagarriaren ezarpenak” fitxa bat dago:
“Osagarriaren ezarpenak” fitxan, “Erabili txata” kontrol-lauki bat dago. Markatu edo desmarkatu zure bideoari lotutako txata gaitzeko edo desgaitzeko.
Tip Fitxa honetan beste ezarpen batzuk egon daitezke, zure PeerTube instantzian instalatutako osagarrien arabera.
Kanaleko txata Instantzia mailan, PeerTubeko administratzaileek aukera dezakete txat-gelak bideo bakoitzeko bakarrak izatea, edo kanal bakoitzeko txat-gela bakarra egotea. Jarri harremanetan zure instantziako administratzaileekin livechat osagarria nola konfiguratzen duten jakiteko.
Partekatu txata Txataren goialdean, “Partekatu txataren esteka” botoi bat dago.
Botoi honek leiho bat irekitzen du, non txatera sartzeko URL bat lor dezakezun. URL hau parteka daiteke.
“Txertatu” fitxak txata webguneetan edo zure zuzeneko igorpenean txertatzeko esteka batzuk eskaintzen ditu.
Aukera batzuk pertsonaliza ditzakezu:
Irakurtzeko soilik: txata irakurri baino ezin izango duzu egin, ez idatzi. Erabilgarria da txataren edukia zure zuzeneko igorpenean sartzeko (ikusi OBS dokumentazioa). Erabili uneko itxuraren koloreak: markatuta badago, zure uneko gaiaren koloreak URLari gehituko zaizkio, esteka irekitzen duen edozein erabiltzailek kolore-sorta bera izan dezan. Sortu iframe bat txata webgune batean txertatzeko: URL baten ordez, zure webgunean txata txertatzeko gehi dezakezun HTML zati bat lortuko duzu. “Panela” fitxari buruzko informazio gehiagorako, ikusi OBS dokumentazioa.
“Web” fitxan, emandako URLak txata PeerTuberen interfazean irekitzen du. Esteka hau beste erabiltzaile batzuekin parteka dezakezu, txatera sartzera gonbidatzeko.
“Partekatu txataren esteka” leihoak “Konektatu XMPP erabiliz” fitxa bat ere izan dezake. Zure instantziako administratzaileek aukera hau gaitu eta behar bezala konfiguratu badute soilik egongo da erabilgarri. Aukera hau erabiliz, txatera edozein XMPP bezero-software erabiliz sartzeko esteka bat eman dezakezu. Horrelako softwareak erabiltzeak, adibidez, moderazio-ekintzak erraz ditzake.
Moderazioa Ikusi moderazioaren dokumentazioa.
Sartu txata zure bideo-igorpenean Ikusi OBS dokumentazioa.
Txataren iraunkortasuna Lehenespenez, txata iraunkorra da. Horrek esan nahi du gelaren edukia denbora batez gordeko dela. Sartzen diren erabiltzaileek iritsi aurretik argitaratutako mezuak ikusiko dituzte.
Iraunkortasunaren portaera alda dezakezu. Ireki txataren goitibeherako menua, eta egin klik “Konfiguratu” aukeran.
Alda daitezkeen hainbat aukera daude.
Adibidez, itzuli beharreko mezu kopuru lehenetsia eta maximoa 0an ezar ditzakezu, iritsi berriek aurretik bidalitako mezurik ikus ez dezaten.
“Gaitu artxibatzea” ere desmarka dezakezu: desmarkatuta badago, mezuak ezabatu egingo dira zerbitzaria berrabiarazten bada.
“Iraunkorra” desmarkatuz gero, gela garbitu egingo da parte-hartzailerik geratzen ez denean.
Ezabatu txataren edukia Txataren edukia ezabatu nahi baduzu, ireki txataren goitibeherako menua, eta egin klik “Suntsitu” aukeran. Leiho bat irekiko da, berrespena eskatuz.
Txata automatikoki berriz sortuko da norbait bertara sartzen saiatzen den bakoitzean, bideoa existitzen den eta “Erabili txata” eginbidea aktibatuta duen bitartean.`,description:"Zure zuzeneko igorpenerako txata konfiguratu eta erabiltzeko oinarri batzuk",tags:[],title:"Oinarri batzuk",uri:"/peertube-plugin-livechat/eu/documentation/user/streamers/basics/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Erabiltzaile-dokumentazioa",content:` Oinarri batzukZure zuzeneko igorpenerako txata konfiguratu eta erabiltzeko oinarri batzuk
Kanalaren konfigurazioaPeerTube kanalen txat-gelen konfigurazioa
IragarpenakGelen jabeek eta administratzaileek iragarpen bereziak bidal ditzakete txatean.
Moderazioapeertube-plugin-livechat osagarriaren moderazio-eginbide aurreratuak
BaldintzakKonfiguratu kanalaren txataren baldintzak
Modu motelapeertube-plugin-livechat osagarriaren modu motela
Moderazio-atzerapenapeertube-plugin-livechat osagarriaren moderazio-atzerapena
Emoji pertsonalizatuakpeertube-plugin-livechat osagarriaren emoji pertsonalizatuak
Emoji soilik moduapeertube-plugin-livechat osagarriaren emoji soilik modua
InkestakInkestak sor ditzakezu ikusleei beren iritzia galdetzeko
Zereginak / Egitekoen zerrendakZereginak eta zeregin-zerrendak kudea ditzakezu zure moderazio-taldearekin.
Moderazio-oharrakpeertube-plugin-livechat osagarriaren moderazio-oharrak
TxatbotaTxatbotaren konfigurazioa
Karaktere bereziakBotak automatikoki modera ditzake karaktere berezi gehiegi dituzten mezuak.
Mezu bikoiztuen debekuaBotak automatikoki modera ditzake mezu bikoiztuak.
Debekatutako hitzakBotak automatikoki modera ditzake debekatutako hitzak dituzten mezuak.
TenporizadoreakBotak aldian-aldian mezu batzuk bidal ditzake.
KomandoakBotak hainbat komandori erantzun diezaieke.`,description:"Nola konfiguratu txata zure zuzeneko igorpenerako",tags:[],title:"Igorleentzat",uri:"/peertube-plugin-livechat/eu/documentation/user/streamers/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Erabiltzaile-dokumentazioa > Igorleentzat",content:` Info Eginbide hau livechat osagarriaren 8.0.0 bertsioarekin dator, eta zure instantziako administratzaileek desgai dezakete.
PeerTuberen ezkerreko menuan, “Txat-gelak” sarrera bat dago:
“Txat-gelak” esteka honek zure kanalen zerrenda batera eramaten zaitu. Kanal batean klik eginez, zure kanaletarako aukera batzuk konfiguratu ahal izango dituzu:
Hemen hau konfigura dezakezu:
Kanalaren txataren baldintzak Mututu erabiltzaile anonimoak balio lehenetsia Modu motela Txatbota Emoji pertsonalizatuak Eginbide gehiago etortzeko… `,description:"PeerTube kanalen txat-gelen konfigurazioa",tags:[],title:"Kanalaren konfigurazioa",uri:"/peertube-plugin-livechat/eu/documentation/user/streamers/channel/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Erabiltzaile-dokumentazioa > Igorleentzat",content:` Info Eginbide hau livechat osagarriaren 12.0.0 bertsioarekin dator. Gelen jabeek eta administratzaileek iragarpen bereziak bidal ditzakete txatean.
Mezu hauek mezu estandarrak baino ikusgarriagoak izango dira.
Iragarpenak bidaltzeko, jabeek eta administratzaileek “Mezu mota” hautatzaile bat izango dute mezu-eremuaren goialdean:
Hainbat mezu mota daude:
Estandarra: mezu estandar bat bidaltzeko. Nabarmendua: mezu hauek koadro urdin batean nabarmenduko dira, besterik gabe. Iragarpena: mezu hauek koadro berde batean egongo dira, eta “Iragarpena” izenburu lodi bat gehituko zaie. Abisua: mezu hauek koadro gorri batean egongo dira, eta “Iragarpena” izenburu lodi bat gehituko zaie. Info Txat-gelaren jabe edo administratzaile ez diren erabiltzaileek ezin dituzte horrelako mezuak bidali.
Warning Oharra: XMPP bezero estandarrek iragarpenak mezu estandar gisa erakutsiko dituzte.`,description:"Gelen jabeek eta administratzaileek iragarpen bereziak bidal ditzakete txatean.",tags:[],title:"Iragarpenak",uri:"/peertube-plugin-livechat/eu/documentation/user/streamers/announcements/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Erabiltzaile-dokumentazioa > Igorleentzat",content:` Warning Atal hau osatu gabe dago oraindik.
Warning Orri honek livechat >= 10.0.0 bertsioen portaera deskribatzen du. Aldaketa batzuk egon ziren PeerTubeko administratzaile eta moderatzaileen sarbide-eskubideak kudeatzeko moduan.
Txatbota Txatbot bat erabil dezakezu, moderazioan lagunduko dizuna. Ikusi txatbotaren dokumentazioa informazio gehiagorako.
Moderazio-tresnetara sartzea Gelaren ezarpenetara eta moderazio-tresnetara sar zaitezke txataren goialdeko goitibeherako menua erabiliz.
Tip Bideoaren jabea txat-gelaren jabea izango da. Horrek esan nahi du gela konfigura dezakeela, ezabatu, beste erabiltzaile batzuk administratzaile bihurtu, …
Tip Livechat v10.0.0 bertsiotik aurrera, PeerTube instantziako administratzaileek eta moderatzaileek ez dute eskubide berezirik geletan lehenespenez. Hala ere, botoi berezi bat dute txataren goialdean: “Bihurtu moderatzaile”. Botoi honetan klik eginez, gelaren jabe-sarbidea emango zaie.
ConverseJSren moderazio-komandoak erabil ditzakezu gela moderatzeko. Txat-gela pantaila osoan irekitzen duzunean, goian eskuinean komando espezifikoak dituen menu bat ere egongo da.
Mututu erabiltzaile anonimoak Info Eginbide hau livechat osagarriaren 10.2.0 bertsioarekin dator. Erabiltzaile anonimoei mezuak bidaltzea eragotz diezaiekezu. Kasu horretan, izena emandako erabiltzaileek soilik hitz egin ahal izango dute txatean.
Eginbide hau gaitzeko edo desgaitzeko, erabili txataren goitibeherako menua, eta ireki “konfiguratu” menua. Inprimakian, “Mututu erabiltzaile anonimoak” kontrol-lauki bat aurkituko duzu.
Erabiltzaile anonimoek ez dute mezu-eremurik izango, eta mezu hau ikusiko dute: “Izena emandako erabiltzaileek soilik bidal ditzakete mezuak.”
Eginbide hau gaituta dagoenean, erabiltzaile anonimoei “bisitari” rola esleituko zaie. Haien rola “parte-hartzaile” bihur dezakezu, horietako batzuei hitz egiten utzi nahi badiezu.
Gelaren konfigurazioa aldatzen baduzu, erabiltzaile anonimo guztiak mututu edo desmututu egingo dira.
Txat-gela berrietarako eginbide hau gaitzea edo desgaitzea aukera dezakezu kanalaren konfigurazio-orrian.
Rolak eta afiliazioak Txat-geletan erabiltzaileei hainbat rol esleitu dakizkieke: jabea, moderatzaileak, kidea, …
Warning Atal hau osatu gabe dago oraindik.
Erabiltzaileak moderatzaile bihur ditzakezu, laguntza behar baduzu.
Anonimizatu moderazio-ekintzak Info Eginbide hau livechat osagarriaren 11.0.0 bertsioarekin dator. Moderazio-ekintzak anonimiza daitezke, nork debekatzen/kanporatzen/… dituen parte-hartzaileak ez ezagutarazteko.
Eginbide hau gaitzeko edo desgaitzeko, erabili txataren goitibeherako menua, eta ireki “konfiguratu” menua. Inprimakian, “Anonimizatu moderazio-ekintzak” kontrol-lauki bat aurkituko duzu.
Txat-gela berrietarako eginbide hau gaitzea edo desgaitzea aukera dezakezu kanalaren konfigurazio-orrian.
Parte-hartzaile baten mezu-historiaren bilaketa Info Eginbide hau livechat osagarriaren 11.0.0 bertsioarekin dator. Gelaren administratzaile edo jabe gisa, parte-hartzaile jakin batek bidalitako mezu guztiak bila ditzakezu.
Horretarako, hainbat modu dituzu:
alboko barrako parte-hartzaileen ondoko goitibeherako menuko “Bilatu mezu guztiak” ekintza erabiliz txat-mezuen ondoko goitibeherako menuko “Bilatu mezu guztiak” ekintza erabiliz Tip Leku gehiago eta irakurgarritasun hobea izateko, ireki txata orri osoko moduan.
Bilaketaren emaitzetan, hainbat informazio erakusten dira parte-hartzailearen ezizenaren eskuinean:
uneko ezizena parte-hartzaileak mezua bidali zuenekoaren desberdina bada, jatorrizko ezizena erakutsiko da parte-hartzailearen JIDa (Jabber IDa) ikusiko duzu parte-hartzailearen occupant-id ere ikusiko duzu Bilaketaren emaitzak ezizen bera izan duten parte-hartzaileei lotutako mezu guztiak ere izango ditu. JIDa eta occupant-id alderatuz bereiz ditzakezu.
Ezabatu gelaren edukia Gela zaharrak ezaba ditzakezu: sartu gelara, eta erabili goiko menua gela suntsitzeko.
Instantziaren moderazioa PeerTube instantziako moderatzaile edo administratzaile gisa, ziurrenik egiaztatu beharko duzu zure erabiltzaileak gaizki portatzen ez direla.
Dauden txat-gela guztiak zerrenda ditzakezu: osagarriaren ezarpenen pantailan, «Zerrendatu gelak» botoi bat dago.
Hortik, zeure burua gelaren moderatzaile ere bihur dezakezu, eskuineko “Bihurtu moderatzaile” botoia erabiliz.`,description:"peertube-plugin-livechat osagarriaren moderazio-eginbide aurreratuak",tags:[],title:"Moderazioa",uri:"/peertube-plugin-livechat/eu/documentation/user/streamers/moderation/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Erabiltzaile-dokumentazioa > Igorleentzat",content:` Info Eginbide hau livechat osagarriaren 10.2.0 bertsioarekin dator. Konfigurazioa Baldintzak gehi ditzakezu zure kanalean. Baldintza hauek txatera sartzen diren erabiltzaile guztiei erakutsiko zaizkie.
Baldintzak konfiguratzeko, joan kanalaren konfigurazio-orrira:
Mezuko URLetan klik egin ahal izango da. Estilo batzuk ere eman ditzakezu: Mezuen estiloa.
Ikusleak Txatera sartzean, ikusleek baldintzak ikusiko dituzte:
Info PeerTube instantziako administratzaileek baldintza orokorrak ere ezar ditzakete. Hala bada, baldintza horiek zure kanalaren baldintzen gainean erakutsiko dira.
Info Erabiltzaile anonimoek beren ezizena aukeratu ondoren soilik ikusiko dituzte baldintzak (hau da: hitz egiteko gai direnean).
Baldintzen edukia edozein unetan alda dezakezu; berehala eguneratuko da ikusle guztientzat.
Erabiltzaileek baldintzak ezkuta ditzakete. Hala eginez gero, baldintzak ez dira berriz erakutsiko, edukia aldatzen ez baduzu behintzat.
Info Zure PeerTube instantziak XMPP bezeroekin txatera sartzea baimentzen badu, bezero horiek erabiltzen dituztenek baldintzak txat-mezu gisa ikusiko dituzte, “Peertube” kontu batetik etorrita. Baldintzak eguneratzen dituzunean, mezu berri bat jasoko dute baldintzen eduki eguneratuarekin.`,description:"Konfiguratu kanalaren txataren baldintzak",tags:[],title:"Baldintzak",uri:"/peertube-plugin-livechat/eu/documentation/user/streamers/terms/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Erabiltzaile-dokumentazioa > Igorleentzat",content:` Info Eginbide hau livechat osagarriaren 8.3.0 bertsioarekin dator. Sarrera Igorle gisa, zure ikusleen mezuen maiztasuna muga dezakezu txatean.
Hau oso erabilgarria izan daiteke:
mezu-uholdeak saihesteko ikusle asko hizketan ari badira, txata irakurtezina izatea saihesteko Erabiltzaileek mezu bat bidali ondoren beste bat bidali aurretik itxaron beharko duten segundo kopurua ezar dezakezu.
Muga hau ez zaie moderatzaileei aplikatzen.
Modu motelaren aukera Kanalaren konfigurazio-orrian, modu motelaren aukera ezar dezakezu:
Balio hau balio lehenetsi gisa aplikatuko zaie zure kanaleko txat-gela guztiei.
Balioa 0an ezartzeak eginbidea desgaituko du.
Balioa zenbaki oso positibo batean ezartzeak erabiltzaileek mezu gehigarririk argitaratu ezin duten epea ezarriko du.
Lehendik dagoen gela baten balioa aldatzeko, ireki gelaren “konfigurazioa” menua (txat-leihoaren goialdean), eta aldatu modu motelaren balioa konfigurazio-inprimakian.
Ikusleentzat Modu motela gaituta badago, erabiltzaileei mezu baten bidez jakinaraziko zaie.
Mezu bat bidaltzen dutenean, idazteko eremua desgaituta egongo da X segundoz (X modu motelaren iraupena izanik).
Muga hau ez zaie moderatzaileei aplikatzen.`,description:"peertube-plugin-livechat osagarriaren modu motela",tags:[],title:"Modu motela",uri:"/peertube-plugin-livechat/eu/documentation/user/streamers/slow_mode/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Erabiltzaile-dokumentazioa > Igorleentzat",content:` Info Eginbide hau livechat osagarriaren 10.3.0 bertsioarekin dator. Sarrera Igorle gisa, txateko mezuak atzeratzea aukera dezakezu, moderatzaileei denbora emateko mezuak ezabatzeko beste parte-hartzaileek irakurri aurretik.
Eginbide hau gaituta dagoenean, moderatzaileek mezu guztiak atzerapenik gabe ikusiko dituzte. Txateko parte-hartzaileek ez dute ikusiko beren mezuak atzeratuta daudenik.
Kontuan hartu moderatzaileek bidalitako mezuak ere atzeratuko direla, beste parte-hartzaileek oraindik ikusten ez dituzten mezuei erantzun ez diezaieten.
Moderazio-atzerapenaren aukera Kanalaren konfigurazio-orrian, “Moderazio-atzerapena” aukera ezar dezakezu:
Balio hau balio lehenetsi gisa aplikatuko zaie zure kanaleko txat-gela guztiei.
Balioa 0an ezartzeak eginbidea desgaituko du.
Balioa zenbaki oso positibo batean ezartzeak mezuei aplikatu beharreko atzerapena ezarriko du, segundotan. Saihestu balio handiegia ezartzea. Egokiena da segundo gutxi batzuk ez gainditzea (4 edo 5 segundo, adibidez).
Lehendik dagoen gela baten balioa aldatzeko, ireki gelaren “konfigurazioa” menua (txat-leihoaren goialdean), eta aldatu moderazio-atzerapenaren balioa konfigurazio-inprimakian.
Warning Une honetan, eginbide honek akats ezagun bat du: txatera sartzen diren erabiltzaileek mezu guztiak jasoko dituzte, baita beste parte-hartzaileentzat oraindik zain dauden mezuak ere. Hala ere, sartu ondoren bidalitako mezuak behar bezala atzeratuko dira.
Tip Moderazio-atzerapen labur bat (segundo 1, adibidez) moderazio-botarekin konbina dezakezu, irain-hitzak dituzten mezuak moderatzaile ez den inork ikusi aurretik ezabatzeko.
Txatean Moderatzaile gisa, mezua zabaldu aurretik geratzen den denbora (segundotan) ikusiko duzu, mezuaren data eta orduaren ondoan.`,description:"peertube-plugin-livechat osagarriaren moderazio-atzerapena",tags:[],title:"Moderazio-atzerapena",uri:"/peertube-plugin-livechat/eu/documentation/user/streamers/moderation_delay/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Erabiltzaile-dokumentazioa > Igorleentzat",content:` Info Eginbide hau livechat osagarriaren 10.1.0 bertsioarekin dator. Kanalaren emojiak Igorleek emoji pertsonalizatuak gehi ditzakete beren kanaletan.
Kanalaren konfigurazio-orrian, ireki “Kanalaren emojiak” fitxa:
Emoji pertsonalizatuak konfigura ditzakezu zure kanalerako. Emoji hauek emoji-hautatzailean egongo dira erabilgarri. Erabiltzaileek beren izen laburrarekin ere erabil ditzakete (adibidez, “:izenlaburra:” idatziz).
Emojiak txatean erabil ditzakezu “:izenlaburra:” idatziz. Izen laburra bi puntuz (:) has edo buka daiteke, eta karaktere alfanumerikoak, azpimarrak eta marratxoak soilik izan ditzake. Oso gomendagarria da bi punturekin hastea, erabiltzaileek osatze automatikoa erabil dezaten (":" idatzi eta TAB sakatuz).
Inportatu / Esportatu Kanalaren konfigurazio-orrian, “Inportatu” eta “Esportatu” botoiak daude. “Esportatu” botoiak fitxategi bat sortzen du, gero beste kanal batean inporta dezakezuna.
Beste edozein iturburutatik inportatzeko fitxategi bat ere sor dezakezu (adibidez, zure Twitch emoji pertsonalizatuak inporta ditzakezu). Fitxategiak baliozko JSON fitxategia izan behar du, formatu hau erabiliz:
[ { "sn": ":short_name:", "url": "https://example.com/image.png" } ] sn atributua izen laburraren kodea da. url atributua zure nabigatzaileak atzi dezakeen edozein irudi-URL izan daiteke, edo inportatu nahi duzun fitxategia adierazten duen Data URL bat.`,description:"peertube-plugin-livechat osagarriaren emoji pertsonalizatuak",tags:[],title:"Emoji pertsonalizatuak",uri:"/peertube-plugin-livechat/eu/documentation/user/streamers/emojis/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Erabiltzaile-dokumentazioa > Igorleentzat",content:` Info Eginbide hau livechat osagarriaren 12.0.0 bertsioarekin dator. Emoji soilik modua “Emoji soilik modua” gai dezakezu zure txat-geletan. Modu hau gaituta dagoenean, parte-hartzaileek emojiak baino ezin dituzte bidali (estandarrak edo kanalaren emoji pertsonalizatuak). Moderatzaileei ez die eragiten muga honek.
Modu hau erabilgarria izan daiteke, adibidez:
Spama edo mezu iraingarriak saihesteko, moderatzeko bertan ez zaudenean. Hizketan ari diren parte-hartzaile gehiegi daudenean, eta ezin duzunean jada behar bezala moderatu. Eginbide hau gaitzeko edo desgaitzeko, erabili txataren goitibeherako menua, eta ireki “konfiguratu” menua. Inprimakian, “Emoji soilik modua” kontrol-lauki bat aurkituko duzu.
Zure txat-gela guztietan batera gaitu nahi baduzu, ireki kanalaren emojien konfigurazio-orria, eta erabili “Gaitu emoji soilik modua kanalaren txat-gela guztietan” botoia.`,description:"peertube-plugin-livechat osagarriaren emoji soilik modua",tags:[],title:"Emoji soilik modua",uri:"/peertube-plugin-livechat/eu/documentation/user/streamers/emojis_only/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Erabiltzaile-dokumentazioa > Igorleentzat",content:` Info Eginbide hau livechat osagarriaren 10.2.0 bertsioarekin dator. Sortu inkesta bat Inkesta berri bat sor dezakezu txataren goiko menuko “Sortu inkesta berri bat” ekintza erabiliz:
Warning Inkesta-eginbide hau ez litzateke bozketa-sistema fidagarritzat hartu behar. Erraza da tranpa egitea. Ez dago mekanismorik erabiltzaile anonimoek hainbat aldiz bozka dezaten eragozteko, txata birkargatze hutsarekin. Botoak ez dira inoiz guztiz anonimoak; zerbitzarirako sarbidea duen norbaitek ikus dezake nork zer aukeraren alde bozkatu duen.
Inkesta-inprimakia Bete inprimakiaren eremuak:
“Galdera”: zure ikusleei egin beharreko galdera “Inkestaren iraupena (minututan)”: ikusleek bozkatu dezaketen denbora “Emaitza anonimoak”: markatuta badago, botoak ez dira publikoki ikusiko txatean “N. aukera”: ikusleei aurkeztuko zaizkien aukerak Gutxienez lehen bi aukeren eremuak bete behar dituzu.
Inprimakia bidali bezain laster, inkesta hasiko da.
Aurretik amaitu gabeko inkesta bat bazegoen, amaitu egingo da eta haren emaitza erakutsiko da.
Sarbide-eskubideak Gela bakoitzeko administratzaile guztiek sor dezakete inkesta berri bat.
Norbait gelaren administratzaile edo jabe bihurtzen duzunean, berehala izango du “Sortu inkesta berri bat” ekintzarako sarbidea.
Norbaiti administratzaile edo jabe eskubideak kentzen dizkiozunean, ezin izango du inkesta berririk sortu. Baina lehendik dagoen edozein inkestak amaitu arte jarraituko du.
Mutututa ez dagoen erabiltzaile orok bozka dezake. Horrek esan nahi du erabiltzaile anonimoei bozkatzea eragotz diezaiekezula “Mututu erabiltzaile anonimoak” eginbidea erabiliz.
Inkestaren fluxua Inkesta hastean, lehen mezu bat bidaliko da txatean, inkesta sortzen duen erabiltzailearen kontutik.
Banner bat ere agertuko da inkesta erakusteko, eta aldian-aldian eguneratuko da uneko botoekin.
Ondoren, ikusleek bozka dezakete beren aukeran klik eginez, edo “!1” bezalako mezu bat txatean bidaliz.
Boto kopuruak aldian-aldian eguneratuko dira bannerrean.
Ikusleek edozein unetan alda dezakete beren botoa, aukera berri bat eginez, besterik gabe. Aurreko aukera berriarekin ordeztuko da.
Tip Ikusle anonimoek beren ezizena aukeratu ondoren soilik bozka dezakete.
“Emaitza anonimoak” markatuta badago, botoak ez zaizkie beste erabiltzaileei erakutsiko. Desmarkatuta badago, botoak publikoki ikusiko dira, “!1” bezalako mezuak ikusiko baitituzu txatean.
Info XMPP bezeroak edo livechat osagarriaren bertsio zaharkituak erabiltzen dituzten ikusleentzat, bannerra ez da ikusiko. Baina mezua txatean ikusiko dute, eta bozkatu ahal izango dute beren aukerak dituzten mezuak bidaliz.
Inkesta amaitzean, mezu berri bat bidaliko da txatean, emaitzekin.
Info Inkesta zaharren emaitzak lortzeko modu bakarra txatean inkestaren amaierako mezua bilatzea da. Oraingoz, inkesten emaitzak ez dira beste inolako modutan gordetzen. Beraz, ez ahaztu inkesten emaitzak idaztea gorde nahi badituzu.`,description:"Inkestak sor ditzakezu ikusleei beren iritzia galdetzeko",tags:[],title:"Inkestak",uri:"/peertube-plugin-livechat/eu/documentation/user/streamers/polls/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Erabiltzaile-dokumentazioa > Igorleentzat",content:` Info Eginbide hau livechat osagarriaren 10.0.0 bertsioarekin dator. Sarrera Livechat osagarriak Zereginen Aplikazio bat dakar: “egitekoen zerrenda” moduko eginbide bat, non zeregin-zerrendak sor ditzakezun eta haietan zereginak gehitu. Gela bakoitzeko administratzaile guztiek zeregin hauetarako sarbidea dute, elkarlanean editatu ahal izateko.
Adibidez, Zereginen Aplikazioa erabil dezakezu:
zure zuzeneko igorpenean landu nahi dituzun gaien zerrenda bat prestatzeko, ezer ahaztuko ez duzula ziurtatzeko zure ikusleen galderak nabarmentzeko, geroago haietara itzuli eta erantzutea ahaztu gabe … Zereginen Aplikazioa erabiltzea Zereginen Aplikazioa irekitzea Zereginen Aplikazioa irekitzeko, “Zereginak” botoi bat dago txataren goiko menuan:
Botoi honetan klik eginez, Zereginen Aplikazioa erakutsi edo ezkutatuko da:
Tip Leku gehiago eta irakurgarritasun hobea izateko, ireki txata orri osoko moduan.
Sarbide-eskubideak Gela bakoitzeko administratzaile guztiek Zereginen Aplikaziorako sarbidea dute (irakurtzeko eta idazteko).
Norbait gelaren administratzaile edo jabe bihurtzen duzunean, berehala izango du Zereginen Aplikaziorako sarbidea. Norbaiti administratzaile edo jabe eskubideak kentzen dizkiozunean, berehala galduko du Zereginen Aplikaziorako sarbidea.
Zeregin-zerrendak Lehenespenez, zure zuzeneko igorpenaren izen bera duen zeregin-zerrenda bat dago.
Behealdeko inprimakia erabil dezakezu zeregin-zerrenda berri bat sortzeko. Lehendik dauden zeregin-zerrendak ere edita ditzakezu editatzeko botoia erabiliz, edo edozein zeregin-zerrenda ezabatu. Zeregin-zerrenda bat ezabatzeak haren zeregin guztiak ere ezabatuko ditu.
Zeregin-zerrendak alfabetikoki ordenatuta daude.
Tip Aldaketa guztiak berehala ikusten dira zure nabigatzaileko fitxa guztietan, eta gelako administratzaile guztientzat.
Zereginak Sortu zereginak Zeregin bat sor dezakezu zeregin-zerrenden eskuineko botoia erabiliz. Horrek bi eremu dituen inprimaki bat irekiko du: zereginaren izen derrigorrezkoa, eta aukerako deskribapen bat.
Editatu zereginak Zereginak eskuineko editatzeko botoia erabiliz edita daitezke.
Zereginak osatutzat (edo osatu gabetzat) marka daitezke zerrendako kontrol-laukian zuzenean klik eginez.
Zereginak ordenatzea / zeregin-zerrenda aldatzea Zereginak ordena ditzakezu, edo zerrenda batetik bestera eraman, arrastatu eta jareginez, besterik gabe.
Sortu zeregin bat txat-mezu batetik Txateko mezu batetik zeregin bat sor dezakezu, mezuaren eskuineko goitibeherako menuko “Sortu zeregin berri bat” botoia erabiliz. Horrek elkarrizketa-koadro bat irekiko du, zeregina zein zeregin-zerrendatan gehitu nahi duzun aukeratzeko. Zereginaren izena erabiltzailearen ezizena izango da, eta zereginaren deskribapena mezuaren edukia.
Eginbide hau erabiliz, adibidez, zure moderatzaileei txateko galdera guztiak nabarmentzeko eska diezaiekezu, zure zuzeneko igorpenean begirada batez ikusteko eta erantzundakoak markatzeko.`,description:"Zereginak eta zeregin-zerrendak kudea ditzakezu zure moderazio-taldearekin.",tags:[],title:"Zereginak / Egitekoen zerrendak",uri:"/peertube-plugin-livechat/eu/documentation/user/streamers/tasks/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Erabiltzaile-dokumentazioa > Igorleentzat",content:` Info Eginbide hau livechat osagarriaren 11.0.0 bertsioarekin dator. Sarrera Livechat osagarriak Moderatzaileen Oharren Aplikazio bat dakar: ohar batzuk idatz ditzakezu, txateko parte-hartzaileei lotu daitezkeenak. Gela bakoitzeko administratzaile guztiek ohar hauetarako sarbidea dute, elkarlanean editatu ahal izateko.
Adibidez, Aplikazio hau erabil dezakezu:
moderatzaileen artean ohar batzuk partekatzeko kanporatu diren edo arazoak sortu dituzten parte-hartzaileei buruzko oharrak hartzeko … Moderatzaileen Oharren Aplikazioa erabiltzea Moderatzaileen Oharren Aplikazioa irekitzea Moderatzaileen Oharren Aplikazioa irekitzeko, “Moderazio-oharrak” botoi bat dago txataren goiko menuan:
Botoi honetan klik eginez, Aplikazioa erakutsi edo ezkutatuko da:
Tip Leku gehiago eta irakurgarritasun hobea izateko, ireki txata orri osoko moduan.
Sarbide-eskubideak Gela bakoitzeko administratzaile guztiek Aplikazio honetarako sarbidea dute (irakurtzeko eta idazteko).
Norbait gelaren administratzaile edo jabe bihurtzen duzunean, berehala izango du Aplikazio honetarako sarbidea. Norbaiti administratzaile edo jabe eskubideak kentzen dizkiozunean, berehala galduko du Aplikazio honetarako sarbidea.
Esparrua Oharrak sortu dituzun gelan soilik daude erabilgarri.
Txat-gelak bideo bati edo kanal bati lotuta egon daitezke. Bideo batetik bestera oharrak gorde nahi badituzu, kontuan hartu kanalei lotutako gelak erabiltzea.
Warning Une honetan, bideoko edo kanaleko gelen aukera instantzia osoko ezarpena da. PeerTubeko administratzaileek soilik alda dezakete, eta txat-gela guztiei aplikatzen zaie. Etorkizunean, aukera hau zure kanalaren aukeretan gehituko da.
Oharrak Sortu/editatu oharrak Goiko gehi botoia erabil dezakezu ohar berri bat sortzeko. Lehendik dauden oharrak ere edita ditzakezu editatzeko botoia erabiliz, edo edozein ohar ezabatu.
Tip Aldaketa guztiak berehala ikusten dira zure nabigatzaileko fitxa guztietan, eta gelako administratzaile guztientzat.
Parte-hartzaile bati lotutako ohar bat hainbat modutan sor dezakezu:
alboko barrako parte-hartzaileen ondoko goitibeherako menuko “Sortu ohar berri bat” ekintza erabiliz txat-mezuen ondoko goitibeherako menuko “Sortu ohar berri bat” ekintza erabiliz Ohar bat parte-hartzaile bati lotuta dagoenean, haren ezizena eta abatarra ikusiko dituzu oharraren goialdean.
Oharren iragazketa Oharrak iragaz ditzakezu parte-hartzaile jakin bati lotutako ohar guztiak aurkitzeko, hainbat modutan:
egin klik oharretan dagoen “Bilatu oharrak” botoian, parte-hartzaile berari lotutako ohar guztiak aurkitzeko egin klik alboko barrako parte-hartzaileen ondoko goitibeherako menuko “Bilatu oharrak” botoian egin klik txat-mezuen ondoko goitibeherako menuko “Bilatu oharrak” botoian Iragazkia ken dezakezu ixteko botoian klik eginez.
Parte-hartzaile baten arabera oharrak iragaztean, hainbat informazio erakusten dira parte-hartzailearen ezizenaren eskuinean:
uneko ezizena oharra sortu zenuenekoaren desberdina bada, jatorrizko ezizena erakutsiko da parte-hartzailearen JIDa (Jabber IDa) ikusiko duzu parte-hartzailearen occupant-id ere ikusiko duzu Bilaketaren emaitzak ezizen bera izan duten parte-hartzaileei lotutako ohar guztiak ere izango ditu. Beraz, erabiltzaile anonimoei buruzko oharrak ere har ditzakezu (JID edo occupant-id koherenterik ez dutenak). JIDa eta occupant-id alderatuz bereiz ditzakezu.
Oharrak ordenatzea Oharrak ordena ditzakezu arrastatu eta jareginez, besterik gabe.`,description:"peertube-plugin-livechat osagarriaren moderazio-oharrak",tags:[],title:"Moderazio-oharrak",uri:"/peertube-plugin-livechat/eu/documentation/user/streamers/moderation_notes/index.html"},{breadcrumb:"Peertube livechat > Dokumentazioa > Erabiltzaile-dokumentazioa > Igorleentzat",content:` Info Eginbide hau livechat osagarriaren 8.0.0 bertsioarekin dator, eta zure instantziako administratzaileek desgai dezakete.
Txatbot bat gai dezakezu zure txat-geletan. Botaren konfigurazioa kanalez kanal egiten da, eta lotutako bideoen txat-gela guztiei aplikatuko zaie.
Orri honetara sartzeko, ikusi kanalaren konfigurazioaren dokumentazioa.
Bertan, bota gai dezakezu eta hainbat aukera konfiguratu:
Karaktere bereziakBotak automatikoki modera ditzake karaktere berezi gehiegi dituzten mezuak.
Mezu bikoiztuen debekuaBotak automatikoki modera ditzake mezu bikoiztuak.
Debekatutako hitzakBotak automatikoki modera ditzake debekatutako hitzak dituzten mezuak.
TenporizadoreakBotak aldian-aldian mezu batzuk bidal ditzake.
KomandoakBotak hainbat komandori erantzun diezaieke.
Bota berehala birkargatuko da orria gordetzen duzunean.`,description:"Txatbotaren konfigurazioa",tags:[],title:"Txatbota",uri:"/peertube-plugin-livechat/eu/documentation/user/streamers/bot/index.html"},{breadcrumb:"Peertube livechat",content:"",description:"",tags:[],title:"Categories",uri:"/peertube-plugin-livechat/eu/categories/index.html"},{breadcrumb:"",content:` Tip Ezkerreko menuko hizkuntza-hautatzailea erabil dezakezu dokumentazio hau hainbat hizkuntzatan ikusteko. Itzulpen batzuk falta dira edo osatu gabe daude. Kasu horretan, testuaren ingelesezko bertsioa ikusiko duzu.
Ongi etorri PeerTube Livechat osagarriaren dokumentaziora.
PeerTube bideo-plataforma deszentralizatu bat da, zuzeneko igorpenak eta VOD (eskariko bideoa) eginbideak eskain ditzakeena. Osagarri honek txat-gaitasunak gehitzen dizkio zure PeerTube instalazioari, ikusleei igorleekin elkarreragiteko aukera emanez.
Osagarri honen gaitasunei begirada bat emateko, ikusi sarrera. Informazio zehatzagoa izateko, behean duzu dokumentazio honen aurkibidea.
Tip Ezkerreko menuko bilaketa-koadroa erabil dezakezu dokumentazioaren atal zehatzak azkar aurkitzeko.
Info Bertsio nagusi batera eguneratu aurretik, irakurri bertsio-oharrak eta aldaketa hausleen zerrenda: CHANGELOG.
SarreraSarrera
DokumentazioaOsagarriaren dokumentazioa
Erabiltzaile-dokumentazioapeertube-plugin-livechat osagarriaren erabiltzaile-dokumentazioa
IkusleentzatNola txateatu igorpenen ikusleek
OBSTxataren edukia OBS erabiliz igortzeko dokumentazioa.
XMPP bezeroakKonektatu txatera XMPP bezero bat erabiliz
IgorleentzatNola konfiguratu txata zure zuzeneko igorpenerako
Oinarri batzukZure zuzeneko igorpenerako txata konfiguratu eta erabiltzeko oinarri batzuk
Kanalaren konfigurazioaPeerTube kanalen txat-gelen konfigurazioa
IragarpenakGelen jabeek eta administratzaileek iragarpen bereziak bidal ditzakete txatean.
Moderazioapeertube-plugin-livechat osagarriaren moderazio-eginbide aurreratuak
BaldintzakKonfiguratu kanalaren txataren baldintzak
Modu motelapeertube-plugin-livechat osagarriaren modu motela
Moderazio-atzerapenapeertube-plugin-livechat osagarriaren moderazio-atzerapena
Emoji pertsonalizatuakpeertube-plugin-livechat osagarriaren emoji pertsonalizatuak
Emoji soilik moduapeertube-plugin-livechat osagarriaren emoji soilik modua
InkestakInkestak sor ditzakezu ikusleei beren iritzia galdetzeko
Zereginak / Egitekoen zerrendakZereginak eta zeregin-zerrendak kudea ditzakezu zure moderazio-taldearekin.
Moderazio-oharrakpeertube-plugin-livechat osagarriaren moderazio-oharrak
TxatbotaTxatbotaren konfigurazioa
Instalazio-gidapeertube-plugin-livechat osagarriaren instalazio-gida
Arazoak konpontzeaOhiko akats batzuk eta haien konponbideak.
Arazo ezagunak: PUZ bateragarritasunaOraingoz, osagarriak x86_64 eta arm64 PUZ arkitekturetan soilik funtzionatzen du zuzenean. Hona hemen beste PUZ arkitektura batzuetarako argibide batzuk.
6.0.0 baino zaharragoa den bertsio batetik eguneratzeaOhar garrantzitsuak bertsio zaharrago batetik eguneratzean.
Administrazio-dokumentazioaPeerTube Livechat osagarriaren administrazioa
EzarpenakPeerTube Livechat osagarriaren ezarpenak
Kanpoko autentifikazioaPeerTube Livechat osagarriaren ezarpenak - Kanpoko autentifikazioa
Prosody mod_firewallProsody zerbitzariaren suebaki-arau aurreratuak
Erabilera aurreratuaEginbide aurreratu batzuk
XMPP bezeroakBaimendu konexioak XMPP bezeroak erabiliz
Matterbridge erabiltzeaMatterbridge erabiltzea beste txat batzuekin zubia egiteko
LagunduLagundu
Jokabide-kodeaContributor Covenant jokabide-kodea
ItzuliItzuli osagarria
Eman zure iritziaEman zure iritzia
GaratuGaratu
DokumentazioaDokumentatu osagarria, edo itzuli dokumentazioa.
Akatsen jarraipena eta eginbide berriakAkatsen jarraipena / Eginbide berrien eskaerak
Technical documentationTechnical documentation
Source codeSource code organization
Third partyDisplaying the livechat with 3rd party software.
Plugin storageData files and folders used on the server
MUC Slow modeMUC Slow mode XEP
InkestakPolls technical documentation
Terms&ConditionsTerms&Conditions implementation
Tasks overviewTask Application technical overview
Moderator notes overviewModerator Notes Application technical overview
Jarri nirekin harremanetanJarri harremanetan egilearekin
KredituakOsagarriaren kredituak`,description:"PeerTube livechat osagarriaren dokumentazioa",tags:[],title:"Peertube livechat",uri:"/peertube-plugin-livechat/eu/index.html"},{breadcrumb:"Peertube livechat",content:"",description:"",tags:[],title:"Tags",uri:"/peertube-plugin-livechat/eu/tags/index.html"}]