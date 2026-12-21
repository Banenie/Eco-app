from pydantic import BaseModel


class LocationOut(BaseModel):
    id: str
    name: str
    address: str
    lat: float
    lng: float


class SubmissionCreate(BaseModel):
    material: str
    amount: float
    unit: str
    date: str
    location_id: str | None = None


class SubmissionOut(BaseModel):
    id: str
    material: str
    amount: float
    unit: str
    date: str
    location_id: str | None


class MaterialStat(BaseModel):
    id: str
    label: str
    total: float
    unit: str


class ComparisonOut(BaseModel):
    id: str
    text: str


class BadgeOut(BaseModel):
    id: str
    title: str
    description: str
    earned: bool


class ProgressOut(BaseModel):
    total_kg: float
    by_material: list[MaterialStat]
    badges: list[BadgeOut]
    quiz_results: dict[str, dict]
    articles_read: list[str]
    comparison: ComparisonOut | None


class ArticleListItem(BaseModel):
    id: str
    title: str
    tag: str
    read_time: int


class ArticleOut(ArticleListItem):
    content: str


class QuizListItem(BaseModel):
    id: str
    title: str
    description: str
    question_count: int


class QuizQuestionOut(BaseModel):
    id: str
    text: str
    options: list[str]
    correct_index: int

class QuizOut(BaseModel):
    id: str
    title: str
    description: str
    questions: list[QuizQuestionOut]


class QuizSubmit(BaseModel):
    answers: dict[str, int]


class QuizResultOut(BaseModel):
    score: int
    total: int