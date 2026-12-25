 # 🤖 FAQ Chatbot (CodeAlpha AI Task 2)

A chatbot that answers FAQs about the CodeAlpha AI internship, along with basic questions on AI, Python, web development and GitHub.
It does not use any paid AI API. It finds the closest question in its own FAQ list and shows the answer.

## ✨ Features
- 💬 Simple chat interface
- 📚 200+ FAQs stored in a JSON file
- 🧹 Text preprocessing with NLTK
- 🎯 Answer matching using cosine similarity
- 🤷 Tells you when no good match is found
- 🖼️ Image button to show a photo in the chat (the bot does not analyse it)
- ⌨️ Send with the Enter key or send button
- 🌙 Dark theme design

## ⚙️ How it works
1. FAQs are stored in `faqs.json`.
2. The user's question is sent from the browser to the Flask server.
3. Text is preprocessed with NLTK (tokenize, lowercase, stemming) and stop words are removed.
4. Questions are converted to TF-IDF vectors.
5. Cosine similarity finds the closest FAQ.
6. Its answer is shown if the match score is at least 0.3.

## 🛠️ Technologies
Python, Flask, NLTK, scikit-learn, HTML, CSS, JavaScript

## 📁 Project Structure
- `app.py` : server and NLP logic
- `faqs.json` : questions and answers
- `requirements.txt` : Python packages
- `static/` : web page, design, script and images

## 🚀 How to run
```
pip install -r requirements.txt
python app.py
```
Open http://127.0.0.1:5000

## ❓ Sample Questions
- What are the internship perks?
- How many tasks do I have to complete?
- What is machine learning?
- What is cosine similarity?

## ⚠️ Limitations
- Questions should be in English.
- It matches words, so very different wording may not be understood.
- It does not remember previous messages.

## 🔮 Future Improvements
- Hindi language support
- Better matching using word embeddings
- Chat history
