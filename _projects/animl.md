---
title: Computer Vision Animal Species Classification
short: ML Species Classification
summary: Fine-tuned CNN and vision-language models for the San Diego Zoo Wildlife Alliance, trained on 500,000 images to 94% accuracy.
where: San Diego Zoo
when: May to August 2026
tools: PyTorch, Linux, ONNX, scikit-learn, CometML

featured: true
order: 1

image: /assets/media/animl.jpg
alt: Camera trap photo of two elands locking horns
---

This summer, I had the awesome opportunity to work as a machine learning fellow at the San Diego Zoo Wildlife Alliance's Conservation Technology Lab. I contributed to their open-source conservation software [AniML](https://conservationtechlab.github.io/animl-py/), which provides AI-assisted camera trap image processing and region-specific species classifier models for ecologists and wildlife biologists.

**Model comparisons**

My primary focus was benchmarking AniML's baseline classifier, EfficientNetV2-M, against two newer architectures: ConvNeXt and BioCLIP 2. Because BioCLIP 2 is a vision-language model instead of a convolutional neural network, I modified the existing pipeline to support it. Through 50+ PyTorch training runs on over 500,000 camera trap wildlife images, I evaluated metrics such as accuracy, precision, and recall. In the process, I gained a thorough, hands-on understanding of machine learning training and debugging, down to inspecting individual layer outputs to track down a tricky EfficientNetV2-M data overflow error. I also systematically fine-tuned EfficientNetV2-M, optimizing hyperparameters such as learning rate, weight decay, stochastic depth rate, and dropout to boost its test accuracy from AniML's previous 89% baseline to 94%.

**New data splitting methods**

One well-known difficulty in computer vision species classification is that models love to cheat - memorizing common backgrounds of camera trap images rather than learning what animals actually look like. To combat this, I built a new data-splitting function adapting scikit-learn utilities to partition data cleanly into training, validation, and test sets, simultaneously ensuring every species is evenly distributed across the sets and each unique camera location belongs to exactly one set.

**Fixed critical bugs in the training pipeline**

I also caught and resolved several silent, performance-degrading bugs in the existing pipeline, including an issue in which cached images were saved incorrectly and another in which the GradScaler for mixed-precision training was reinitialized every epoch instead of having its state preserved.

![Camera trap imagery of a jaguar](/assets/media/animl2.png)

Working on this project was a highlight of my summer, and I’m grateful to the Conservation Technology team for all their support and feedback. Beyond everything I learned about model training, debugging, and the code review process on a real-world codebase, this summer solidified how much I enjoy working on computer vision, and I'm super excited to see what cool problems I get to dig into next!