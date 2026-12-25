import json

from flask import Flask, request, jsonify
from nltk.tokenize import wordpunct_tokenize
from nltk.stem import PorterStemmer
from sklearn.feature_extraction.text import TfidfVectorizer, ENGLISH_STOP_WORDS
from sklearn.metrics.pairwise import cosine_similarity

app = Flask(__name__, static_folder="static", static_url_path="")
stemmer = PorterStemmer()


# text ko saaf karna: tokenize, lowercase, faltu words hatana, stemming
def clean(text):
    words = wordpunct_tokenize(text.lower())
    words = [w for w in words if w.isalnum()]
    important = [w for w in words if w not in ENGLISH_STOP_WORDS]
    # agar sab words hat gaye to original words hi rakho
    return " ".join(stemmer.stem(w) for w in (important or words))


# FAQs load karna
with open("faqs.json", encoding="utf-8") as f:
    faqs = json.load(f)

questions = []
answers = []
for faq in faqs:
    for q in faq["questions"]:
        questions.append(clean(q))
        answers.append(faq["answer"])

# sawaalon ko numbers (TF-IDF) mein badalna
vectorizer = TfidfVectorizer(token_pattern=r"(?u)\b\w+\b")
faq_vectors = vectorizer.fit_transform(questions)


def get_answer(message):
    user_vector = vectorizer.transform([clean(message)])
    scores = cosine_similarity(user_vector, faq_vectors)[0]
    best = scores.argmax()

    if scores[best] < 0.3:
        return "Sorry, iska jawab mere FAQs mein nahi hai. Sawaal doosre tarike se poochiye."
    return answers[best]


@app.route("/")
def home():
    return app.send_static_file("index.html")


@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json(silent=True) or {}
    return jsonify({"answer": get_answer(data.get("message", ""))})


if __name__ == "__main__":
    app.run()
