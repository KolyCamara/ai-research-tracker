// Transcribed from Liu, Shapira & Yue (2021), Scientometrics, doi:10.1007/s11192-021-03868-4 (CC BY 4.0).
// Row format: name | OpenAlex phrases (";"-separated) | B | A∩B | N | decision (I = include, E = exclude)
// Phrases replace Web of Science wildcards: OpenAlex stemming covers plurals.

export const CORE = [
  "artificial intelligence","artificial intelligent","neural network","neural net","machine learning","expert system",
  "natural language processing","deep learning","reinforcement learning","learning algorithm",
  "supervised learning","unsupervised learning","semi-supervised learning","self-supervised learning","intelligent agent",
];

const parse = (table, text) => text.trim().split("\n").map((line) => {
  const [name, phrases, b, ab, n, decision] = line.split("|");
  return { table, name, phrases: phrases.split(";"), b: +b, ab: +ab, n: n ? +n : null, include: decision === "I" };
});

export const TABLE2 = parse(2, `
Backpropagation Learning|backpropagation learning;back-propagation learning;bp learning|381|373||I
Backpropagation Algorithm|backpropagation algorithm;back-propagation algorithm|1348|1252||I
Long Short-term Memory|long short-term memory|2316|2111||I
PCNN|pcnn;pulse coupled neural network|321|286||I
Perceptron|perceptron|5836|5042||I
Neuro Evolution|neuro-evolution;neuroevolution|132|114||I
Liquid State Machine|liquid state machine|47|40||I
Deep Belief Net|deep belief network;deep belief net|861|723||I
Radial Basis Function Network|radial basis function network;rbfnn;rbf network|1985|1654||I
Deep Network|deep network;deep net|1119|930||I
Autoencoder|autoencoder|1996|1644||I
Committee Machine|committee machine|140|115||I
Training Algorithm|training algorithm|1533|1252||I
Backpropagation Network|backpropagation network;back-propagation network;bp network|566|456||I
Q learning|q learning|1218|980||I
Convolutional Network|convolutional network;convolution network|1796|1443||I
Actor-critic Algorithm|actor-critic algorithm|69|55||I
Feedforward Network|feedforward network;feed-forward network|1168|929||I
Hopfield Network|hopfield network|198|157||I
Neocognitron|neocognitron|46|36||I
Xgboost|xgboost|372|288||I
Boltzmann Machine|boltzmann machine|849|655||I
Activation Function|activation function|2337|1800||I
Neurodynamic Programming|neurodynamic programming;neuro dynamic programming|40|30||I
Learning Model|learning model|8007|5790||I
Neurocomputing|neurocomputing;neuro-computing|148|106||I
Temporal Difference Learning|temporal difference learning|121|86||I
Echo State Network|echo state network|431|304||I
`);

export const TABLE3 = parse(3, `
Transfer Learning|transfer learning|2269|1588|21|I
Gradient Boosting|gradient boosting|1152|804|25|I
Adversarial Learning|adversarial learning|187|129|25|I
Feature Learning|feature learning|1574|1085|25|I
Heuristic Dynamic Programming|heuristic dynamic programming|99|68|5|E
Generative Adversarial Network|generative adversarial network|1080|738|23|I
Representation Learning|representation learning|793|532|24|I
Multiagent Learning|multiagent learning;multi-agent learning|106|71|25|I
Reservoir Computing|reservoir computing|361|238|18|I
Co-training|co-training|182|114|24|I
PAC Learning|pac learning;probably approximately correct learning|64|40|25|I
Extreme Learning Machine|extreme learning machine|3842|2394|24|I
Instance-based Learning|instance-based learning|152|89|10|E
Recurrent Network|recurrent network;recurrent net|712|416|4|E
Competitive Learning|competitive learning|245|134|11|E
Ensemble Learning|ensemble learning|1935|1110|25|I
Learning Rule|learning rule|1132|639|9|E
Propagation Algorithm|propagation algorithm|1637|920|5|E
Machine Intelligence|machine intelligence|291|162|24|I
Neuro fuzzy|neuro fuzzy;neurofuzzy|4324|2379|25|I
Stochastic Gradient Descent|stochastic gradient descent|585|321|11|E
Lazy Learning|lazy learning|64|35|25|I
Multiple-instance Learning|multi instance learning;multiple instance learning;multiinstance learning|395|213|25|I
Multi-task Learning|multi task learning;multitask learning|928|500|25|I
Computational Intelligence|computational intelligence|1511|813|25|I
Neural Model|neural model|1411|756|25|I
Multi Label Learning|multi label learning;multilabel learning|420|225|25|I
Similarity Learning|similarity learning|152|78|25|I
Statistical Relational Learning|statistical relational learning|80|41|25|E
Support Vector Regression|support vector regression|4655|2359|25|I
Manifold Regularization|manifold regularization;manifold regularisation|310|157|25|I
Decision Forest|decision forest|191|96|24|I
Generalization Error|generalization error;generalisation error|469|232|24|I
Adaptive Dynamic Programming|adaptive dynamic programming;approximate dynamic programming|926|457|5|E
Transductive Learning|transductive learning|122|60|25|I
Neurorobotics|neurorobotics;neuro-robotics|110|54|25|I
Inductive Logic Programming|inductive logic programming|122|59|25|I
Natural Language Understanding|natural language understanding|120|57|24|I
Adaboost|adaboost;adaptive boosting|1707|801|23|I
Incremental Learning|incremental learning|967|452|16|I
Random Forest|random forest|14190|6594|23|I
Cognitive Computing|cognitive computing|190|88|7|E
Metric Learning|metric learning|890|407|25|I
Neural Gas|neural gas|165|75|24|I
Grammatical Inference|grammatical inference|62|28|25|I
Support Vector Machine|support vector machine|34278|15250|20|I
Multi Label Classification|multi label classification;multilabel classification|668|297|18|I
Chatbot|chatbot|153|67|8|E
Conditional Random Field|conditional random field|1296|562|19|I
Intelligent System|intelligent system|2365|1018|11|E
Multi Class Classification|multi class classification;multiclass classification|1262|542|17|I
Mixture Of Experts|mixture of experts|173|74|23|I
Concept Drift|concept drift|447|191|25|I
Genetic Programming|genetic programming|2267|957|18|I
String Kernel|string kernel|88|37|14|I
Learning To Rank|learning to rank;machine-learned ranking|395|164|25|I
Boosting Algorithm|boosting algorithm|436|181|25|I
Robot Learning|robot learning|200|83|21|I
Relevance Vector Machine|relevance vector machine|550|228|25|I
Feature Selection|feature selection|14472|5833|12|E
Computational Learning|computational learning|133|53|9|E
Adaptive Learning|adaptive learning|1514|602|12|E
Gradient Descent|gradient descent|3454|1327|7|E
Pattern Classification|pattern classification|2497|952|11|E
Connectionism|connectionism;connectionist|139|53|20|I
Multiple Kernel Learning|multiple kernel learning;multi kernel learning;multikernel learning|694|259|25|I
Graph Learning|graph learning|172|64|17|I
Naive Bayes Classifier|naive bayes classifier;naive bayesian classifier|1119|412|14|I
Rule-based System|rule-based system|768|274|21|I
Classification Algorithm|classification algorithm|5510|1960|15|I
Graph Kernel|graph kernel|198|69|21|I
Rule Induction|rule induction|316|110|22|I
Feature Extraction|feature extraction|18493|6368|12|E
Decision Tree|decision tree|11257|3848|11|E
Generative Model|generative model|1702|569|10|E
Intelligent Control|intelligent control|1465|487|7|E
Manifold Learning|manifold learning|1331|442|21|I
Structured Learning|structured learning|1059|351|9|E
Label Propagation|label propagation|541|178|25|I
Hypergraph Learning|hypergraph learning|67|22|25|I
Case-based Reasoning|case-based reasoning|1007|327|8|E
One Class Classifiers|one class classifier;one class classification|482|156|24|I
Intelligent Algorithm|intelligent algorithm|884|285|25|I
Bio Inspired Computing|bio inspired computing;bioinspired computing|200|61|12|E
`);

const T4 = `Cognitive Robotics,183,54;Knowledge-based System,692,202;Affective Computing,603,174;Computer Vision,11386,3268;Text Mining,5123,1467;Natural Language Generation,130,37;Supervised Classification,3578,998;Dictionary Learning,1922,519;Online Learning,4199,1129;Preference Learning,233,62;Kernel PCA,750,194;Data Mining,18117,4626;Anomaly Detection,3525,872;Artificial Immune System,689,162;Kernel Method,2202,493;Fuzzy Logic,12350,2762;Latent Dirichlet Allocation,1084,234;Gaussian Kernel,1284,275;Autonomous Learning,263,56;Regression Tree,5394,1137;Pattern Recognition,19626,4136;Evolutionary Computation,2559,538;Automated Planning,248,52;Firefly Algorithm,1288,270;Learning Automata,523,109;Bayesian Learning,1117,232;Topic Model,2056,422;Knowledge Representation,2007,409;Machine Vision,2666,540;Granular Computing,556,112;Clonal Selection Algorithm,224,45;Active Learning,3889,779;Speech Recognition,5012,995;Markov Decision Process,3032,596;Probabilistic Relational Model,31,6;Game Tree,88,17;Big Data,16201,3027;Bayesian Network,6079,1103;Gaussian Process,6329,1139;Classification Tree,1787,316;Commonsense Reasoning,51,9;Particle Swarm Optimization,21909,3854;Autonomous Robot,1168,201;Genetic Algorithm,49488,8330;Face Recognition,7813,1287;Probabilistic Logic,218,35;Latent Semantic Analysis,692,111;Recommendation System,4239,667;Junction Tree,77,12;Ambient Intelligence,650,100;Kernel Regression,681,104;Swarm Intelligence,2403,364;Hidden Markov Model,6672,1008;Logic Programming,736,109;Artificial Bee Colony,2569,378;Association Rule,2377,337;Autonomous Agent,923,128;Ant Colony Optimization,3704,490;Expectation Propagation,129,17;Automated Reasoning,255,33;Collaborative Filtering,1948,250;Flower Pollination Algorithm,292,37;Evolutionary Algorithm,13331,1651;Discriminant Analysis,18374,2217;Heuristic Search,1024,122;Emotion Recognition,4322,508;Proximal Gradient,436,51;Multi-agent System,9776,1118;Bee Colony Algorithm,1765,201;Matrix Factorization,6389,682;Graph Mining,368,36;Memetic Algorithm,1147,106;Multi Robot System,947,87;Anytime Algorithm,80,7;Coordinate Descent,1052,90;Graphical Model,5627,468;Swarm Robotics,277,23;Pattern Mining,1115,87;Structured Prediction,6786,479;Spatial Reasoning,358,25;Cloud Computing,11515,768;Belief Propagation,1430,94;Bayesian Model,7859,465;EM Algorithm,4391,239;Heuristic Algorithm,6998,363;Clique Tree,41,2;Bayesian Inference,10952,510;Markov Chain,20058,755;Agent-based Model,5181,165;Description Logic,361,11;Logistic Regression,177869,3620;AI,17949,3119`;

export const TABLE4 = T4.split(";").map((row) => {
  const [name, b, ab] = row.split(",");
  return { table: 4, name, phrases: [name.toLowerCase()], b: +b, ab: +ab, n: null, include: false };
});

export const ALL_TERMS = [...TABLE2, ...TABLE3, ...TABLE4];
