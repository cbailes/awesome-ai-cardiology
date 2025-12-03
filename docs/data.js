// Data structure for awesome-ai-cardiology
const data = {
    repositories: [
        {
            name: "ahaque/arrhythmia-nn",
            url: "https://github.com/ahaque/arrhythmia-nn",
            description: "Neural network for detecting cardiac dysrhythmia",
            paper: "http://cs229.stanford.edu/proj2014/Albert%20Haque,%20Cardiac%20Dysrhythmia%20Detection%20with%20GPU-Accelerated%20Neural%20Networks.pdf"
        },
        {
            name: "awni/ecg",
            url: "https://github.com/awni/ecg",
            description: "Cardiologist-level arrhythmia detection and classification in ambulatory electrocardiograms using a deep neural network"
        },
        {
            name: "limagbz/arrhythmia-alarms",
            url: "https://github.com/limagbz/arrhythmia-alarms",
            description: "Detecting false arrhythmia alarms in the ICU using Convolutional Neural Networks"
        },
        {
            name: "akshaynathr/deep_heart_hackatho",
            url: "https://github.com/akshaynathr/deep_heart_hackatho",
            description: "Anomaly detection system for heart diseases from ECG using machine learning"
        },
        {
            name: "SajadMo/ECG-Heartbeat-Classification-seq2seq-model",
            url: "https://github.com/SajadMo/ECG-Heartbeat-Classification-seq2seq-model",
            description: "Inter- and intra- patient ECG heartbeat classification for arrhythmia detection: a sequence to sequence deep learning approach"
        },
        {
            name: "nicolebrimmer/senior-thesis",
            url: "https://github.com/nicolebrimmer/senior-thesis",
            description: "Predicting Ventricular Tachycardia Using LSTMs and ECG Signals"
        },
        {
            name: "pablocarreraflorez/heartbeat-deep-learning",
            url: "https://github.com/pablocarreraflorez/heartbeat-deep-learning",
            description: "Experiments in deep learning with heartbeat signals derived from the MIT-BIH Arrhythmia Dataset and The PTB Diagnostic ECG Database"
        },
        {
            name: "sbasu26/Predicting-Heart-Disease-using-ANN",
            url: "https://github.com/sbasu26/Predicting-Heart-Disease-using-ANN",
            description: "Heart disease prediction using various approaches with Keras and Tensorflow"
        },
        {
            name: "SreehariRamMohan/Heart-Sounds-Deep-Learning",
            url: "https://github.com/SreehariRamMohan/Heart-Sounds-Deep-Learning",
            description: "Diagnose heart arrhythmias using deep learning using very low cost equipment"
        },
        {
            name: "Atharvious/Predicting-Heart-Disease",
            url: "https://github.com/Atharvious/Predicting-Heart-Disease",
            description: "Prediction of heart disease using a deep learning neural network"
        },
        {
            name: "Vikashtripathi/Deep-learning-for-heart-disease-prediction",
            url: "https://github.com/Vikashtripathi/Deep-learning-for-heart-disease-prediction",
            description: "Deep neural network model for heart disease prediction using 10 practical datapoints"
        },
        {
            name: "nerdySingh/LifeTech",
            url: "https://github.com/nerdySingh/LifeTech",
            description: "Comprehensive system that can detect cardiac abnormalities using machine learning and low cost hardware with emergency SMS notifications"
        },
        {
            name: "sachanganesh/heartbeat-classification",
            url: "https://github.com/sachanganesh/heartbeat-classification",
            description: "Deep Stethoscope: CNN Heartbeat Classifier"
        }
    ],

    datasets: [
        {
            name: "Kachuee-Fazeli-Sarrafzadeh ECG Heartbeat Categorization Dataset",
            url: "https://www.kaggle.com/shayanfazeli/heartbeat",
            source: "Kaggle"
        },
        {
            name: "MIT-BIH Arrhythmia Database",
            url: "https://www.kaggle.com/taejoongyoon/mitbit-arrhythmia-database",
            source: "Kaggle"
        },
        {
            name: "MIT-BIH Atrial Fibrillation Database",
            url: "https://physionet.org/physiobank/database/afdb/",
            source: "PhysioNet"
        },
        {
            name: "CinC Challenge 2016: Heart Sound Training Sets",
            url: "https://physionet.org/physiobank/database/challenge/2016/",
            source: "PhysioNet"
        },
        {
            name: "PhysioNet Database Collection",
            url: "https://physionet.org/physiobank/database/",
            source: "PhysioNet"
        },
        {
            name: "Janosi-Steinbrunn-Pfisterer-Detrano Heart Disease Data Set",
            url: "https://archive.ics.uci.edu/ml/datasets/Heart+Disease",
            source: "UC Irvine ML Repository"
        },
        {
            name: "DeepQ Arrhythmia Database",
            url: "https://storage.googleapis.com/research_htc_com_assets/publications/ecg-mmh17.pdf",
            description: "A Large-Scale Dataset for Arrhythmia Detector Evaluation - Meng-Hsi Wu, Edward Y. Chang (2017)"
        }
    ],

    tutorials: [
        {
            title: "ECG arrhythmia classification using a 2-D convolutional neural network",
            url: "https://medium.com/datadriveninvestor/ecg-arrhythmia-classification-using-a-2-d-convolutional-neural-network-33aa586bad67",
            author: "Ankur Singh",
            year: 2018
        },
        {
            title: "Detecting Heart Arrhythmias with Deep Learning in Keras with Dense, CNN, and LSTM",
            url: "https://towardsdatascience.com/detecting-heart-arrhythmias-with-deep-learning-in-keras-with-dense-cnn-and-lstm-add337d9e41f",
            author: "Andrew Long",
            year: 2019
        }
    ],

    challenges: [
        {
            name: "Classifying Heart Sounds Challenge",
            url: "http://www.peterjbentley.com/heartchallenge/",
            year: "2011-2012"
        },
        {
            name: "Classification of Normal/Abnormal Heart Sound Recordings: the PhysioNet/Computing in Cardiology Challenge",
            url: "https://physionet.org/challenge/2016/",
            year: 2016
        },
        {
            name: "AF Classification from a short single lead ECG recording: the PhysioNet/Computing in Cardiology Challenge",
            url: "https://physionet.org/challenge/2017/",
            year: 2017
        }
    ],

    clinicalTrials: [
        {
            name: "Development of a Novel Convolution Neural Network for Arrhythmia Classification (AI-ECG)",
            url: "https://clinicaltrials.gov/ct2/show/NCT03662802",
            organization: "Sanjeev Bhavnani MD, Scripps Clinic"
        },
        {
            name: "Artificial Intelligence With Deep Learning and Genes on Cardiovascular Disease",
            url: "https://clinicaltrials.gov/ct2/show/NCT03877614",
            organization: "National Cheng-Kung University Hospital"
        }
    ],

    teams: [
        {
            name: "Cardiac MRI analysis @ MIT",
            url: "https://www.csail.mit.edu/research/cardiac-mri-analysis"
        },
        {
            name: "Arrhythmia detection @ Stanford University",
            url: "https://stanfordmlgroup.github.io/projects/ecg2/"
        }
    ],

    news: [
        {
            title: "Stanford computer scientists develop an algorithm that diagnoses heart arrhythmias with cardiologist-level accuracy",
            url: "https://news.stanford.edu/2017/07/06/algorithm-diagnoses-heart-arrhythmias-cardiologist-level-accuracy/",
            author: "Taylor Kubota",
            year: 2017
        },
        {
            title: "How AI based arrhythmia detector can explain its decisions",
            url: "https://medium.com/mawi-band/how-ai-based-arrhythmia-detector-can-explain-its-decisions-b4f433faa4a2",
            author: "Artem Bachynskyi",
            year: 2018
        },
        {
            title: "Machine learning overtakes humans in predicting death or heart attack",
            url: "https://www.escardio.org/The-ESC/Press-Office/Press-releases/machine-learning-overtakes-humans-in-predicting-death-or-heart-attack",
            author: "European Society of Cardiology",
            year: 2019
        },
        {
            title: "Artificial Intelligence and Echocardiography",
            url: "https://www.acc.org/latest-in-cardiology/articles/2019/06/18/07/43/artificial-intelligence-and-echocardiography",
            author: "Akhil Narang, Roberto M. Lang",
            year: 2019
        },
        {
            title: "Artificial Intelligence examining ECGs predicts irregular heartbeat, death risk",
            url: "https://newsroom.heart.org/news/artificial-intelligence-examining-ecgs-predicts-irregular-heartbeat-death-risk",
            author: "American Heart Association",
            year: 2019
        },
        {
            title: "Applications for Artificial Intelligence in Cardiovascular Imaging",
            url: "https://www.dicardiology.com/article/applications-artificial-intelligence-cardiovascular-imaging",
            author: "Dave Fornell, Diagnostic and Interventional Cardiology",
            year: 2019
        }
    ],

    externalResources: [
        {
            name: "Cardiac segmentation at Papers With Code",
            url: "https://paperswithcode.com/task/cardiac-segmentation"
        },
        {
            name: "Electrocardiography at Papers With Code",
            url: "https://paperswithcode.com/area/medical/electrocardiography-ecg"
        }
    ]
};

// Sample papers data structure (subset for demonstration - full data would be much larger)
const papers = {
    general: [
        {
            title: "Artificial Intelligence in Precision Cardiovascular Medicine",
            authors: "Chayakrit Krittanawong, HongJu Zhang, Zhen Wang, Mehmet Aydar, Takeshi Kitai",
            year: 2017,
            url: "https://www.sciencedirect.com/science/article/pii/S0735109717368456"
        },
        {
            title: "Artificial Intelligence in Cardiology",
            authors: "Kipp W. Johnson, Jessica Torres Soto, Benjamin S. Glicksberg, Khader Shameer, Riccardo Miotto, Mohsin Ali, Euan Ashley, Joel T. Dudley",
            year: 2018,
            url: "https://www.onlinejacc.org/content/71/23/2668"
        },
        {
            title: "Deep learning for cardiovascular medicine: a practical primer",
            authors: "Chayakrit Krittanawong, Kipp W Johnson, Robert S Rosenson, Zhen Wang, Mehmet Aydar, Usman Baber, James K Min, W H Wilson Tang, Jonathan L Halperin, Sanjiv M Narayan",
            year: 2019,
            url: "https://academic.oup.com/eurheartj/article-abstract/40/25/2058/5366208"
        }
    ],
    diagnostics: {
        arrhythmias: [
            {
                title: "Cardiologist-Level Arrhythmia Detection With Convolutional Neural Networks",
                authors: "Pranav Rajpurkar, Awni Hannun, Masoumeh Haghpanahi, Codie Bourn, and Andrew Ng",
                year: 2017,
                url: "https://stanfordmlgroup.github.io/projects/ecg/"
            },
            {
                title: "ECG arrhythmia classification using a 2-D convolutional neural network",
                authors: "Tae Joon Jun, Hoang Minh Nguyen, Daeyoun Kang, Dohyeun Kim, Daeyoung Kim, Young-Hak Kim",
                year: 2018,
                url: "https://arxiv.org/abs/1804.06812"
            },
            {
                title: "Cardiologist-level arrhythmia detection and classification in ambulatory electrocardiograms using a deep neural network",
                authors: "Awni Y. Hannun, Pranav Rajpurkar, Masoumeh Haghpanahi, Geoffrey H. Tison, Codie Bourn, Mintu P. Turakhia, Andrew Y. Ng",
                year: 2019,
                url: "https://stanfordmlgroup.github.io/projects/ecg2/"
            }
        ],
        heartFailure: [
            {
                title: "A deep-learning classifier identifies patients with clinical heart failure using whole-slide images of H&E tissue",
                authors: "Jeffrey J. Nirschl, Andrew Janowczyk, Eliot G. Peyster, Renee Frank, Kenneth B. Margulies, Michael D. Feldman, Anant Madabhushi",
                year: 2018,
                url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5882098/"
            }
        ]
    },
    prediction: [
        {
            title: "DeepHeart: Semi-Supervised Sequence Learning for Cardiovascular Risk Prediction",
            authors: "Brandon Ballinger, Johnson Hsieh, Avesh Singh, Nimit Sohoni, Jack Wan, Geoffrey H. Tison, Gregory M. Marcus, Jose M. Sanchez, Carol Maguire Jeffrey E. Olgin, Mark J. Pletcher",
            year: 2018,
            url: "https://arxiv.org/pdf/1802.02511.pdf"
        },
        {
            title: "Cardiovascular Event Prediction by Machine Learning: The Multi-Ethnic Study of Atherosclerosis",
            authors: "Bharath Ambale-Venkatesh, Xiaoying Yang, Colin O. Wu, Kiang Liu, W. Gregory Hundley, Robyn McClelland",
            year: 2017,
            url: "https://www.ahajournals.org/doi/full/10.1161/CIRCRESAHA.117.311312"
        }
    ],
    prognostics: [
        {
            title: "Machine Learning Improves Risk Stratification After Acute Coronary Syndrome",
            authors: "Paul D. Myers, Benjamin M. Scirica, Collin M. Stultz",
            year: 2017,
            url: "https://www.nature.com/articles/s41598-017-12951-x"
        }
    ],
    treatment: [
        {
            title: "Utilizing dynamic treatment information for MACE prediction of acute coronary syndrome",
            authors: "Huilong Duan, Zhoujian Sun, Wei Dong, Zhengxing Huang",
            year: 2019,
            url: "https://link.springer.com/article/10.1186/s12911-018-0730-7"
        }
    ]
};
