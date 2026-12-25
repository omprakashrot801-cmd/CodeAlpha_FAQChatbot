# 🤖 FAQ Chatbot (CodeAlpha AI Task 2)

A chatbot that answers FAQs about the CodeAlpha AI internship.

## ⚙️ How it works
1. FAQs are stored in `faqs.json`.
2. Text is preprocessed with NLTK (tokenize, lowercase, stemming) and stop words are removed.
3. Questions are converted to TF-IDF vectors.
4. Cosine similarity finds the closest FAQ and its answer is shown.

## 🛠️ Technologies
Python, Flask, NLTK, scikit-learn, HTML, CSS, JavaScript

## 🚀 How to run
```
pip install -r requirements.txt
python app.py
```
Open http://127.0.0.1:5000

## ⚠️ Limitations
Questions should be in English. It matches words, so very different wording may not be understood.
