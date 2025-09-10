from sqlalchemy import Column, Integer, String, ForeignKey, Text, Boolean, DateTime, Date
from sqlalchemy.orm import relationship
from .database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, nullable=False)
    name = Column(String, nullable=True, default="Anonymous")
    role = Column(String, default="startup")
    hashed_password = Column(String, nullable=True)

    founder_id = Column(Integer, ForeignKey("founders.id"), nullable=True)
    investor_id = Column(Integer, ForeignKey("investors.id"), nullable=True)

    founder = relationship("Founder", back_populates="user", uselist=False)
    investor = relationship("Investor", back_populates="user", uselist=False)


class Founder(Base):
    __tablename__ = "founders"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    startup_id = Column(Integer, ForeignKey("startups.id"))

    user = relationship("User", back_populates="founder")
    startup = relationship("Startup", back_populates="founders")

class Investor(Base):
    __tablename__ = "investors"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    legal_status = Column(String, nullable=True)
    address = Column(String, nullable=True)
    email = Column(String, nullable=False, unique=True)
    phone = Column(String, nullable=True)
    created_at = Column(String, nullable=True)
    description = Column(Text, nullable=True)
    investor_type = Column(String, nullable=True)
    investment_focus = Column(String, nullable=True)

    user = relationship("User", back_populates="investor")


class Startup(Base):
    __tablename__ = "startups"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    legal_status = Column(String, nullable=True)
    address = Column(String, nullable=True)
    email = Column(String, nullable=False)
    phone = Column(String, nullable=True)
    created_at = Column(String, nullable=True)
    description = Column(Text, nullable=True)
    website_url = Column(String, nullable=True)
    social_media_url = Column(String, nullable=True)
    project_status = Column(String, nullable=True)
    needs = Column(Text, nullable=True)
    sector = Column(String, nullable=True)
    maturity = Column(String, nullable=True)

    founders = relationship("Founder", back_populates="startup")
    news = relationship("News", back_populates="startup")
    projects = relationship("Project", back_populates="startup")


class News(Base):
    __tablename__ = "news"

    id = Column(Integer, primary_key=True, index=True)
    news_date = Column(String, nullable=True)
    location = Column(String, nullable=True)
    title = Column(String, nullable=False)
    category = Column(String, nullable=True)
    startup_id = Column(Integer, ForeignKey("startups.id"), nullable=True)
    description = Column(Text, nullable=False)

    startup = relationship("Startup", back_populates="news")


class Partner(Base):
    __tablename__ = "partners"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    legal_status = Column(String, nullable=True)
    address = Column(String, nullable=True)
    email = Column(String, nullable=False, unique=True)
    phone = Column(String, nullable=True)
    created_at = Column(String, nullable=True)
    description = Column(Text, nullable=True)
    partnership_type = Column(String, nullable=True)


class Event(Base):
    __tablename__ = "event"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    date = Column(DateTime, nullable=True)
    location = Column(String, nullable=True)
    description = Column(String, nullable=True)
    event_type = Column(String, nullable=True)
    target_audience = Column(String, nullable=True)

class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    status = Column(String, nullable=True)
    link = Column(String, nullable=True)

    startup_id = Column(Integer, ForeignKey("startups.id"), nullable=False)
    startup = relationship("Startup", back_populates="projects")