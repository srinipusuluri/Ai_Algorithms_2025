// app.js - Interactivity for AI Algorithms Web App

// Function to generate resource links for algorithms
function generateLinks(name) {
    const sites = [
        { short: 'G', alt: 'Google Search', base: 'https://www.google.com/search?q=' },
        { short: 'YT', alt: 'YouTube Search', base: 'https://www.youtube.com/results?search_query=' },
        { short: 'GH', alt: 'GitHub Search', base: 'https://github.com/search?q=' },
        { short: 'AX', alt: 'ArXiv Search', base: 'https://arxiv.org/search/?query=' },
        { short: 'HF', alt: 'Hugging Face Search', base: 'https://huggingface.co/models?search=' },
        { short: 'OA', alt: 'OpenAI Docs', base: 'https://platform.openai.com/docs/' },
        { short: 'LC', alt: 'LangChain Docs', base: 'https://python.langchain.com/docs' },
        { short: 'KG', alt: 'Kaggle Search', base: 'https://www.kaggle.com/search?q=' }
    ];
    return sites.map(site =>
        `<a href="${site.base}${encodeURIComponent(name)}" target="_blank" title="${site.alt}" class="resource-link">${site.short}</a>`
    ).join('');
}

// Data structure containing all AI algorithms by category
const categories = [
    {
        name: "MACHINE LEARNING ALGORITHMS (Classical)",
        icon: "fas fa-brain",
        algorithms: [
            { name: "Linear Regression", desc: "Linear method to predict continuous values based on relationship between variables", usage: "Stock price prediction, sales forecasting, trend analysis" },
            { name: "Logistic Regression", desc: "Logistic function for binary and multiclass classification tasks", usage: "Medical diagnosis, spam email detection, credit scoring" },
            { name: "Decision Trees", desc: "Tree-like model for making decisions based on feature conditions", usage: "Customer segmentation, loan approval, game AI" },
            { name: "Random Forests", desc: "Ensemble of decision trees for improved accuracy and reduced overfitting", usage: "Classification and regression tasks, medical diagnosis, ecology" },
            { name: "Gradient Boosting Machines (GBM)", desc: "Boosting technique building models sequentially to correct errors", usage: "Web search ranking, ecology modeling, online advertising" },
            { name: "AdaBoost", desc: "Adaptive boosting algorithm that adjusts weights for hard-to-classify examples", usage: "Face detection, spam filtering, medical diagnosis" },
            { name: "Bagging", desc: "Bootstrap aggregating to improve stability and accuracy of machine learning algorithms", usage: "Reducing variance in unstable models, recommendation systems" },
            { name: "Stochastic Gradient Descent (SGD)", desc: "Variant of gradient descent using random sample for faster convergence", usage: "Large-scale machine learning, neural network training" },
            { name: "Support Vector Machines (SVM)", desc: "Algorithm finding optimal hyperplane to separate classes in high-dimensional space", usage: "Image classification, text categorization, biological sequence analysis" },
            { name: "Naive Bayes", desc: "Probability-based classification assuming feature independence", usage: "Spam filtering, sentiment analysis, document categorization" },
            { name: "K-Nearest Neighbors (KNN)", desc: "Instance-based learning using nearest neighbors for classification/regression", usage: "Pattern recognition, recommender systems, anomaly detection" },
            { name: "K-Means Clustering", desc: "Partitioning algorithm grouping data points into k clusters based on similarity", usage: "Market segmentation, image compression, anomaly detection" },
            { name: "Hierarchical Clustering", desc: "Builds hierarchy of clusters either agglomeratively or divisively", usage: "Taxonomy creation, social network analysis, biology" },
            { name: "DBSCAN", desc: "Density-based clustering identifying clusters of arbitrary shapes", usage: "Spatial data analysis, outlier detection, astronomy" },
            { name: "Mini-Batch K-Means", desc: "Variant of K-means using small random samples for efficiency", usage: "Large dataset clustering, real-time processing" },
            { name: "Expectation Maximization (EM)", desc: "Iterative method finding maximum likelihood in probabilistic models", usage: "Missing data imputation, Gaussian mixtures, speech recognition" },
            { name: "Principal Component Analysis (PCA)", desc: "Dimensionality reduction technique finding principal components", usage: "Data visualization, noise reduction, feature extraction" },
            { name: "Spectral Clustering", desc: "Uses eigenvalues of similarity matrix for dimensionality reduction before clustering", usage: "Image segmentation, social network analysis, computer vision" },
            { name: "OPTICS", desc: "Density-based clustering creating reachability plot for cluster analysis", usage: "Identifying hierarchical clusters, spatial data mining" },
            { name: "Anomaly Detection", desc: "Identifying data points significantly different from rest", usage: "Network security, fraud detection, system health monitoring" }
        ]
    },
    {
        name: "NATURAL LANGUAGE PROCESSING (NLP)",
        icon: "fas fa-comment-dots",
        algorithms: [
            { name: "Bag of Words (BoW)", desc: "Text representation counting word occurrences ignoring grammar and word order", usage: "Document classification, sentiment analysis, information retrieval" },
            { name: "Term Frequency–Inverse Document Frequency (TF-IDF)", desc: "Weighting scheme measuring term importance considering frequency and rarity", usage: "Text mining, search engine ranking, content recommendation systems" },
            { name: "LDA (Latent Dirichlet Allocation)", desc: "Probabilistic topic modeling method discovering abstract topics in documents", usage: "Document categorization, content recommendation, trend analysis" },
            { name: "Conditional Random Fields (CRF)", desc: "Statistical modeling technique for structured prediction problems", usage: "Named entity recognition, part-of-speech tagging, biological sequence analysis" },
            { name: "Word2Vec", desc: "Neural network model transforming words into vector representations", usage: "Semantic similarity, word analogies, text classification tasks" },
            { name: "GloVe (Global Vectors for Word Representation)", desc: "Unsupervised learning algorithm creating vector representations capturing global corpus statistics", usage: "Word analogy tasks, sentiment analysis, machine translation systems" },
            { name: "ELMo (Embeddings from Language Models)", desc: "Deep contextualized word representations using bidirectional LSTMs", usage: "Question answering, sentiment analysis, coreference resolution" },
            { name: "BERT (Bidirectional Encoder Representations from Transformers)", desc: "Transformer-based language model understanding context from both directions", usage: "Text classification, named entity recognition, question answering systems" },
            { name: "RoBERTa", desc: "Optimized BERT variant with improved training data and masking strategies", usage: "Text classification, language understanding and generation tasks" },
            { name: "GPT (Generative Pretrained Transformer)", desc: "Autoregressive transformer model for natural language generation", usage: "Text completion, chatbots, creative content generation" },
            { name: "Transformer-XL", desc: "Transformer architecture handling long-range dependencies with memory mechanism", usage: "Long document processing, language modeling, translation" },
            { name: "XLNet", desc: "Generalized autoregressive pretrained method using permutation language modeling", usage: "Language understanding, question answering, text generation" },
            { name: "Seq2Seq Models", desc: "Encoder-decoder neural networks for sequence-to-sequence learning", usage: "Machine translation, text summarization, dialogue response generation" },
            { name: "T5 (Text-to-Text Transfer Transformer)", desc: "Transformer model treating all NLP tasks as text-to-text transformations", usage: "Multitask learning, translation, summarization, question answering" }
        ]
    },
    {
        name: "DEEP LEARNING & FOUNDATION MODELS",
        icon: "fas fa-network-wired",
        algorithms: [
            { name: "Artificial Neural Networks (ANN)", desc: "Basic neural network structure with layers of interconnected nodes", usage: "Pattern recognition, approximation of complex functions, data classification" },
            { name: "Convolutional Neural Networks (CNN)", desc: "Neural network using convolutional layers for spatial data processing", usage: "Image recognition, video analysis, computer vision tasks" },
            { name: "Recurrent Neural Networks (RNN)", desc: "Neural network with feedback loops processing sequential data", usage: "Time series forecasting, language modeling, speech recognition" },
            { name: "LSTM (Long Short-Term Memory)", desc: "Specialized RNN cell preventing vanishing gradient problem", usage: "Sequence prediction, anomaly detection, music generation" },
            { name: "Gated Recurrent Unit (GRU)", desc: "Simplified LSTM variant with fewer parameters", usage: "Sequence modeling, language translation, speech synthesis" },
            { name: "Autoencoders", desc: "Neural networks learning to compress and decompress data", usage: "Feature extraction, data denoising, dimensionality reduction" },
            { name: "Variational Autoencoders (VAE)", desc: "Probabilistic variant of autoencoders using variational inference", usage: "Generative modeling, image synthesis, representation learning" },
            { name: "Generative Adversarial Networks (GAN)", desc: "Two-network system generating realistic data through adversarial training", usage: "Image generation, style transfer, data synthesis" },
            { name: "Diffusion Models (Stable Diffusion, DDPM, DDIM)", desc: "Generative models learning by removing noise gradually", usage: "High-quality image synthesis, text-to-image generation" },
            { name: "Deep Belief Networks (DBN)", desc: "Multi-layer neural network with RBMs for unsupervised learning", usage: "Feature detection, classification, predictive modeling" },
            { name: "Boltzmann Machines", desc: "Stochastic neural networks modeling energy-based systems", usage: "Optimization problems, associative memory, pattern recognition" },
            { name: "Capsule Networks (CapsNet)", desc: "Neural network using capsules for higher-order spatial information", usage: "Object recognition, pose estimation, digit classification" },
            { name: "Residual Networks (ResNet)", desc: "Deep network using residual connections to address vanishing gradients", usage: "Image classification, object detection, medical imaging" },
            { name: "Vision Transformers (ViT)", desc: "Transformer architecture dividing images into patches for processing", usage: "Image classification, segmentation, vision-language understanding" },
            { name: "Sparse Transformer", desc: "Transformer with sparse attention patterns for efficiency", usage: "Long-range sequence modeling, language generation" },
            { name: "Mixture of Experts (MoE)", desc: "Distributed computation routing inputs to expert subnetworks", usage: "Large-scale language modeling, multitask learning" },
            { name: "Retrieval-Augmented Generation (RAG)", desc: "Hybrid system combining retrieval and generative capabilities", usage: "Open-domain question answering, knowledge-grounded dialogue" },
            { name: "Reinforcement Learning with Human Feedback (RLHF)", desc: "Training approach using human preferences for model alignment", usage: "Safe conversational AI, personalized content generation" },
            { name: "LoRA (Low-Rank Adaptation)", desc: "Fine-tuning method using low-rank matrix decomposition", usage: "Efficient model adaptation, language model personalization" }
        ]
    },
    {
        name: "COMPUTER VISION & IMAGE PROCESSING",
        icon: "fas fa-eye",
        algorithms: [
            { name: "SIFT (Scale-Invariant Feature Transform)", desc: "Algorithm detecting and describing local features in images that are invariant to scale and rotation", usage: "Image matching, object recognition, 3D reconstruction" },
            { name: "SURF (Speeded-Up Robust Features)", desc: "Accelerated version of SIFT for real-time feature detection and description", usage: "Object recognition tasks requiring speed, mobile vision applications" },
            { name: "HOG (Histogram of Oriented Gradients)", desc: "Feature descriptor representing gradient orientation distributions for object detection", usage: "Pedestrian detection, human body pose estimation, object recognition" },
            { name: "ORB (Oriented FAST and Rotated BRIEF)", desc: "Efficient alternative combining FAST detection and BRIEF descriptor with added rotation invariance", usage: "Real-time vision applications, low-compute environments, robotics" },
            { name: "FAST Corner Detector", desc: "High-speed corner detection algorithm using intensity comparisons", usage: "Real-time tracking, SLAM, motion estimation" },
            { name: "Harris Corner Detector", desc: "Corner detection method based on intensity variations in local neighborhoods", usage: "Image matching, motion detection, 3D reconstruction" },
            { name: "YOLO (You Only Look Once)", desc: "Real-time object detection framework detecting multiple objects in single pass", usage: "Real-time object detection, autonomous vehicles, surveillance" },
            { name: "SSD (Single Shot MultiBox Detector)", desc: "Single-shot multi-box detection approach for object detection with different scales and aspect ratios", usage: "Real-time object detection, embedded systems, video analysis" },
            { name: "Faster R-CNN", desc: "Two-stage object detection framework using region proposal network", usage: "Accurate object detection, instance segmentation, scene understanding" },
            { name: "Mask R-CNN", desc: "Extension of Faster R-CNN for instance segmentation with pixel-level masks", usage: "Image segmentation, object detection with masks, medical imaging" },
            { name: "RetinaNet", desc: "Single-stage focal loss-based detector addressing class imbalance in detectors", usage: "Dense object detection, aerial image analysis, industrial inspection" },
            { name: "U-Net", desc: "Convolutional network for biomedical image segmentation with encoder-decoder structure", usage: "Medical image segmentation, cell counting, satellite image analysis" },
            { name: "DINO / CLIP (Vision-Language Embeddings)", desc: "Self-supervised vision transformers and contrastive language-image pretraining for joint embeddings", usage: "Image-text matching, zero-shot classification, multimodal alignment" },
            { name: "SAM (Segment Anything Model)", desc: "Foundation model for promptable segmentation of any object in images", usage: "Interactive segmentation, annotation assistance, content creation" },
            { name: "ControlNet", desc: "Conditional image generation controlling diffusion models with additional inputs", usage: "Controlled image synthesis, artistic generation, structure preservation" },
            { name: "OpenPose / MediaPipe Pose", desc: "Real-time pose estimation detecting human body keypoints and poses", usage: "Pose tracking, gesture recognition, fitness applications" },
            { name: "Depth Estimation (MiDaS, DPT)", desc: "Monocular depth estimation using transformers or CNNs for single-image depth prediction", usage: "3D reconstruction, AR/VR, autonomous navigation" }
        ]
    },
    {
        name: "MULTIMODAL (TEXT + IMAGE + AUDIO + CODE)",
        icon: "fas fa-cube",
        algorithms: [
            { name: "CLIP (Contrastive Language–Image Pretraining)", desc: "Joint vision-language model learning through contrastive learning between images and text", usage: "Image-text matching, zero-shot image classification, multimodal search" },
            { name: "ALIGN", desc: "Alignment method aligning noisy image alt-text pairs at scale for vision-language pretraining", usage: "Large-scale vision-language alignment, zero-shot transfer learning" },
            { name: "BLIP / BLIP-2", desc: "Bootstrapping language-image pretraining and its improved version for vision-language tasks", usage: "Image captioning, visual question answering, text-to-image generation" },
            { name: "Flamingo (DeepMind)", desc: "Visual language model handling interleaved sequences of text and images", usage: "Open-ended multimodal generation, visual dialogue, captioning" },
            { name: "PaLI / PaLM-E (Google)", desc: "Paired language-image model integrating vision understanding into large language models", usage: "Multimodal reasoning, image understanding, open-ended QA" },
            { name: "Gemini (DeepMind Multimodal Model)", desc: "Large multimodal model handling multiple modalities simultaneously", usage: "Advanced multimodal understanding, complex reasoning tasks, general AI applications" },
            { name: "LLaVA (Large Language and Vision Assistant)", desc: "Large language model augmented with visual understanding capabilities", usage: "Visual question answering, image captioning, multimodal dialogue" },
            { name: "Kosmos-2 / Kosmos-3 (Microsoft)", desc: "Family of multimodal models supporting text-image reasoning and generation", usage: "Document layout understanding, multimodal dialogue, grounded text generation" },
            { name: "GIT (Generative Image-to-Text)", desc: "Generative transformer model converting images to descriptive text", usage: "Image captioning, visual content understanding, assistive technologies" },
            { name: "Perceiver / Perceiver IO", desc: "General architecture processing arbitrary modalities in a unified way", usage: "Cross-modal understanding, efficient multimodal processing, general perception tasks" },
            { name: "OpenAI GPT-4V (Vision + Text)", desc: "Advanced language model with integrated vision capabilities for comprehensive understanding", usage: "Advanced visual question answering, detailed image analysis, multimodal reasoning" },
            { name: "MMLU (Benchmark for Multimodal Reasoning)", desc: "Evaluation benchmark testing knowledge of pre-trained multimodal models", usage: "Model evaluation and benchmarking for multimodal capabilities" }
        ]
    },
    {
        name: "VOICE, SPEECH & AUDIO AI",
        icon: "fas fa-volume-up",
        algorithms: [
            { name: "MFCC (Mel-Frequency Cepstral Coefficients)", desc: "Representation of short-term power spectrum based on linear cosine transform of log power spectrum", usage: "Speech recognition, speaker identification, audio classification" },
            { name: "Hidden Markov Models (Speech Recognition)", desc: "Statistical models used for sequential data, modeling speech as sequence of hidden states", usage: "Speech recognition, handwriting recognition, bioinformatics" },
            { name: "DeepSpeech (Mozilla)", desc: "End-to-end automatic speech recognition engine using deep neural networks", usage: "Speech-to-text applications, voice interfaces, transcription services" },
            { name: "Wav2Vec / Wav2Vec 2.0", desc: "Framework learning speech representations directly from raw audio using self-supervised learning", usage: "Automatic speech recognition, voice activity detection, speaker verification" },
            { name: "HuBERT (Hidden-Unit BERT)", desc: "Self-supervised learning approach discretizing waveform and using BERT-like masking", usage: "Speech recognition, language identification, audio understanding" },
            { name: "Whisper (OpenAI)", desc: "General-purpose speech recognition model handling multiple languages and audio conditions", usage: "Transcription, translation, multi-language speech processing" },
            { name: "Tacotron 2 (Text-to-Speech)", desc: "End-to-end neural text-to-speech synthesis using attention, sequence-to-sequence models", usage: "Voice synthesis, text-to-speech applications, assistive technologies" },
            { name: "FastSpeech / FastSpeech 2", desc: "Non-autoregressive transformer-based text-to-speech models for faster and better synthesis", usage: "Real-time voice synthesis, high-quality text-to-speech, mobile applications" },
            { name: "WaveNet (Google DeepMind)", desc: "Deep generative model producing raw audio waveforms using dilated causal convolutions", usage: "Audio generation, high-quality speech synthesis, music synthesis" },
            { name: "MelGAN / HiFi-GAN (Neural Vocoders)", desc: "GAN-based neural vocoders converting mel-spectrograms to audio waveforms", usage: "Neural voice synthesis, real-time vocoding, audio compression" },
            { name: "Speaker Diarization (x-vectors)", desc: "Process segmenting audio by speakers and labeling speakers", usage: "Meeting transcription, surveillance, content indexing" },
            { name: "Voice Cloning (SV2TTS, YourTTS)", desc: "Techniques synthesizing specific person's voice from few samples", usage: "Custom voice synthesis, accessibility tools, entertainment" },
            { name: "Audio Spectrogram Transformer (AST)", desc: "Vision transformer adapted for audio spectrogram classification", usage: "Audio classification, environmental sound recognition, music genre classification" },
            { name: "MusicGen / AudioLM / MusicLM", desc: "Models generating music and audio using transformer-based generation", usage: "Music composition, sound design, audio content creation" }
        ]
    },
    {
        name: "REINFORCEMENT LEARNING",
        icon: "fas fa-gamepad",
        algorithms: [
            { name: "Q-Learning", desc: "Model-free reinforcement learning algorithm learning value of actions to maximize rewards", usage: "Traditional RL tasks, game playing, robotics control" },
            { name: "Deep Q-Network (DQN)", desc: "Deep learning extension using neural networks to approximate Q-values", usage: "Complex environments with high-dimensional states, Atari games" },
            { name: "SARSA", desc: "On-policy reinforcement learning algorithm similar to Q-learning but using current action", usage: "Online learning settings, problems needing immediate policy improvement" },
            { name: "Policy Gradient", desc: "Direct policy optimization methods adjusting policy parameters via gradient ascent", usage: "Continuous control problems, robotics, complex action spaces" },
            { name: "Actor-Critic", desc: "Hybrid approach combining policy-based actors with value-based critics", usage: "Scalable RL, learning stability, sample efficiency" },
            { name: "DDPG (Deep Deterministic Policy Gradient)", desc: "Deterministic policy gradient method for continuous action spaces", usage: "Continuous control tasks, robotics, autonomous driving" },
            { name: "TD3 (Twin Delayed DDPG)", desc: "Improved DDPG with twin critics and delayed policy updates for stability", usage: "Robust continuous control, preventing value overestimation" },
            { name: "PPO (Proximal Policy Optimization)", desc: "Trust-region policy optimization ensuring updates stay within safe bounds", usage: "General RL problems, stable learning, OpenAI models" },
            { name: "TRPO (Trust Region Policy Optimization)", desc: "Constrained optimization ensuring policy changes within trust region", usage: "Safe policy improvement, constrained optimization problems" },
            { name: "Soft Actor-Critic (SAC)", desc: "Maximum entropy reinforcement learning maximizing rewards plus entropy", usage: "Continuous control with exploration, robotic manipulators" },
            { name: "Monte Carlo Tree Search (MCTS)", desc: "Search algorithm building decision trees through simulation rollouts", usage: "Game playing, planning problems, combinatorial optimization" },
            { name: "AlphaGo / AlphaZero", desc: "Advanced MCTS-based algorithms defeating human champions using deep learning", usage: "Strategic games, chess, Go, complex decision making" }
        ]
    },
    {
        name: "OPTIMIZATION, EVOLUTIONARY & META-LEARNING",
        icon: "fas fa-chart-line",
        algorithms: [
            { name: "Gradient Descent", desc: "Iterative optimization algorithm updating parameters in direction of negative gradient", usage: "Training neural networks, minimizing loss functions in machine learning" },
            { name: "Adam / RMSProp / Adagrad", desc: "Adaptive gradient-based optimizers adjusting learning rates per parameter automatically", usage: "Deep learning training, scenarios needing adaptive optimization" },
            { name: "Simulated Annealing", desc: "Probabilistic technique finding global optimum by allowing uphill moves at high temperature", usage: "Discrete optimization problems, extracting magnetic properties, scheduling" },
            { name: "Genetic Algorithms (GA)", desc: "Population-based optimization inspired by natural selection principles", usage: "Search and optimization problems, feature selection, scheduling" },
            { name: "Particle Swarm Optimization (PSO)", desc: "Swarm intelligence algorithm particles moving through search space guided by own and neighbors' experience", usage: "Continuous optimization, posterior sampling, neural network training" },
            { name: "Ant Colony Optimization (ACO)", desc: "Metaheuristic inspired by ant foraging using pheromone trails to find optimal paths", usage: "Discrete optimization, routing problems, assignment problems" },
            { name: "Bayesian Optimization", desc: "Sequential design strategy building surrogate model to guide exploration of expensive functions", usage: "Hyperparameter tuning, experimental design, root finding" },
            { name: "Evolution Strategies (ES)", desc: "Black-box optimization methods using mutation and selection operators over Gaussian samples", usage: "Derivative-free optimization, reinforcement learning, policy search" },
            { name: "Hyperparameter Optimization (Optuna, Ray Tune)", desc: "Automated methods for finding optimal hyperparameters using Bayesian optimization and parallel search", usage: "Machine learning model tuning, neural architecture search" },
            { name: "Meta-Learning / Model-Agnostic Meta-Learning (MAML)", desc: "Technique learning how to learn, adapting quickly to new tasks with few examples", usage: "Few-shot learning, transfer learning, adaptation to new environments" }
        ]
    },
    {
        name: "KNOWLEDGE, GRAPH & REASONING AI",
        icon: "fas fa-project-diagram",
        algorithms: [
            { name: "PageRank", desc: "Algorithm ranking web pages based on link structure and importance propagation", usage: "Search engine ranking, social network analysis, citation analysis" },
            { name: "Graph Convolutional Networks (GCN)", desc: "Neural networks operating directly on graphs using spectral convolution over adjacency matrix", usage: "Node classification, link prediction, graph embedding" },
            { name: "Graph Attention Networks (GAT)", desc: "Graph neural networks usingattention mechanism to assign weights to importance of neighboring nodes", usage: "Heterogeneous graphs, interpretable GNNs, social network analysis" },
            { name: "Node2Vec / DeepWalk", desc: "Graph embedding techniques learning low-dimensional representations preserving graph structure", usage: "Graph visualization, node classification, link prediction" },
            { name: "Knowledge Graph Embeddings (TransE, RotatE, DistMult)", desc: "Embedding methods representing entities and relations in knowledge graphs as vectors", usage: "Question answering, recommendation systems, knowledge completion" },
            { name: "Neural-Symbolic Reasoning", desc: "Hybrid approach combining neural networks with symbolic reasoning for logical inference", usage: "Trustworthy AI, explainable models, planning and reasoning problems" },
            { name: "Chain-of-Thought (CoT) Reasoning", desc: "Prompting technique enabling models to reason step-by-step through complex problems", usage: "Mathematical reasoning, commonsense reasoning, multi-step problem solving" },
            { name: "Toolformer / Function Calling", desc: "Models learning to call external tools and functions as part of their generation process", usage: "Complex tasks requiring computation, API integration, open-ended problem solving" },
            { name: "Memory-Augmented Neural Networks (MANN)", desc: "Architectures augmented with external memory for storing and retrieving information", usage: "Reasoning tasks, associative recall, continual learning" },
            { name: "Retrieval-Based Reasoning (RBR)", desc: "Approach retrieving relevant information from knowledge bases before generating answers", usage: "Open-domain question answering, knowledge-grounded generation" },
            { name: "Vector Databases + RAG Pipelines (FAISS, Chroma, Milvus)", desc: "Systems storing vector embeddings and supporting fast semantic search with retrieval-augmented generation", usage: "Semantic search, question answering, content retrieval" }
        ]
    }
];

// Function to initialize the app
function initializeApp() {
    const categoriesContainer = document.getElementById('categories');
    categories.forEach(category => {
        const categoryCard = createCategoryCard(category);
        categoriesContainer.appendChild(categoryCard);
    });
}

// Function to create a category card
function createCategoryCard(category) {
    const card = document.createElement('div');
    card.className = 'category-card bg-white/20 rounded-xl p-6 backdrop-blur-sm shadow-lg hover:bg-white/30 transition-all cursor-pointer';
    card.onclick = () => toggleCategory(card);

    card.innerHTML = `
        <div class="flex items-center justify-between mb-4">
            <div class="flex items-center space-x-3">
                <i class="${category.icon} text-3xl text-black"></i>
                <h2 class="text-xl font-semibold text-black">${category.name}</h2>
            </div>
            <i class="fas fa-chevron-down text-black text-xl transition-transform chevron-icon"></i>
        </div>
        <div class="expand-transition overflow-hidden max-h-0">
            <ul class="space-y-2">
                ${category.algorithms.map(algorithm => {
                    if (typeof algorithm === 'string') {
                        return `<li class="algorithm-item text-black p-3 bg-white/10 rounded-lg">${algorithm}</li>`;
                    } else {
                        return `<li class="algorithm-item text-black p-3 bg-white/10 rounded-lg cursor-pointer" onclick="toggleAlgorithm(this)">${algorithm.name}<div class="details hidden mt-2 text-xs text-white-300"><p><strong>What:</strong> ${algorithm.desc}</p><p><strong>Where used:</strong> ${algorithm.usage}</p><div class="flex flex-wrap gap-1 mt-1">${generateLinks(algorithm.name)}</div></div></li>`;
                    }
                }).join('')}
            </ul>
        </div>
    `;

    return card;
}

// Function to toggle algorithm details
function toggleAlgorithm(li) {
    event.stopPropagation();
    const details = li.querySelector('.details');
    details.classList.toggle('hidden');
}

// Function to toggle category expansion
function toggleCategory(card) {
    const content = card.querySelector('.expand-transition');
    const chevron = card.querySelector('.chevron-icon');

    if (content.style.maxHeight) {
        // Close
        content.style.maxHeight = null;
        chevron.style.transform = 'rotate(0deg)';
    } else {
        // Open
        content.style.maxHeight = content.scrollHeight + 'px';
        chevron.style.transform = 'rotate(180deg)';
    }
}

// Search state
let searchTimeout = null;
let currentSearchTerm = '';
let originalCategories = [];

// Function to highlight text
function highlightText(text, searchTerm) {
    if (!searchTerm) return text;
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    return text.replace(regex, '<span class="search-highlight">$1</span>');
}

// Function to perform search
function performSearch(searchTerm) {
    const categoriesContainer = document.getElementById('categories');
    const normalizedSearch = searchTerm.toLowerCase().trim();

    if (!normalizedSearch) {
        // Show all categories
        categoriesContainer.innerHTML = '';
        originalCategories.forEach(category => {
            const categoryCard = createCategoryCard(category);
            categoriesContainer.appendChild(categoryCard);
        });
        return;
    }

    // Filter categories and algorithms
    const filteredCategories = categories.map(category => {
        const filteredAlgorithms = category.algorithms.filter(algorithm => {
            return algorithm.name.toLowerCase().includes(normalizedSearch) ||
                   algorithm.desc.toLowerCase().includes(normalizedSearch) ||
                   algorithm.usage.toLowerCase().includes(normalizedSearch);
        });

        return filteredAlgorithms.length > 0 ? { ...category, algorithms: filteredAlgorithms } : null;
    }).filter(Boolean);

    // Display filtered results
    categoriesContainer.innerHTML = '';
    filteredCategories.forEach(category => {
        const categoryCard = createFilteredCategoryCard(category, normalizedSearch);
        categoriesContainer.appendChild(categoryCard);
    });
}

// Function to create filtered category card with highlights
function createFilteredCategoryCard(category, searchTerm) {
    const card = document.createElement('div');
    card.className = 'category-card bg-white/20 rounded-xl p-6 backdrop-blur-sm shadow-lg hover:bg-white/30 transition-all cursor-pointer';
    card.onclick = () => toggleCategory(card);

    card.innerHTML = `
        <div class="flex items-center justify-between mb-4">
            <div class="flex items-center space-x-3">
                <i class="${category.icon} text-3xl text-black"></i>
                <h2 class="text-xl font-semibold text-black">${highlightText(category.name, searchTerm)}</h2>
            </div>
            <i class="fas fa-chevron-down text-black text-xl transition-transform chevron-icon"></i>
        </div>
        <div class="expand-transition overflow-hidden max-h-0">
            <ul class="space-y-2">
                ${category.algorithms.map(algorithm => {
                    return `<li class="algorithm-item text-black p-3 bg-white/10 rounded-lg cursor-pointer" onclick="toggleAlgorithm(this)">
                        ${highlightText(algorithm.name, searchTerm)}
                        <div class="details hidden mt-2 text-xs text-white-300">
                            <p><strong>What:</strong> ${highlightText(algorithm.desc, searchTerm)}</p>
                            <p><strong>Where used:</strong> ${highlightText(algorithm.usage, searchTerm)}</p>
                            <div class="flex flex-wrap gap-1 mt-1">${generateLinks(algorithm.name)}</div>
                        </div>
                    </li>`;
                }).join('')}
            </ul>
        </div>
    `;

    return card;
}

// Function to debounce search
function debounceSearch(searchTerm) {
    const searchIcon = document.getElementById('search-icon');

    // Show loading state
    searchIcon.parentElement.classList.add('search-loading');
    currentSearchTerm = searchTerm;

    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        performSearch(searchTerm);
        searchIcon.parentElement.classList.remove('search-loading');
    }, 300); // 300ms debounce
}

// Function to handle search input
function handleSearchInput() {
    const searchInput = document.getElementById('search-input');
    const searchTerm = searchInput.value;

    if (searchTerm !== currentSearchTerm) {
        debounceSearch(searchTerm);
    }
}

// Function to toggle search input visibility
function toggleSearchInput() {
    const searchInput = document.getElementById('search-input');
    const searchIcon = document.getElementById('search-icon');

    if (searchInput.classList.contains('show')) {
        // Hide search input
        searchInput.classList.remove('show');
        searchInput.value = '';
        performSearch(''); // Reset to show all
        searchIcon.className = 'fas fa-search text-black text-lg cursor-pointer hover:scale-110 transition-transform';
    } else {
        // Show search input
        searchInput.classList.add('show');
        searchInput.focus();
        searchIcon.className = 'fas fa-times text-black text-lg cursor-pointer hover:scale-110 transition-transform';
    }
}

// Initialize search functionality
function initializeSearch() {
    const searchIcon = document.getElementById('search-icon');
    const searchInput = document.getElementById('search-input');

    // Store original categories
    originalCategories = [...categories];

    // Event listeners
    searchIcon.addEventListener('click', toggleSearchInput);
    searchInput.addEventListener('input', handleSearchInput);
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            toggleSearchInput();
        }
    });
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    initializeSearch();
});
