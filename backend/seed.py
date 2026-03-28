import os
import django
import sys
from datetime import date

# Ensure this script runs from the backend directory context
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'portfolio_project.settings')
django.setup()

from portfolio.models import Skill, Project, Experience

def run_seed():
    # Create Skills
    print("Seeding Skills...")
    s1, _ = Skill.objects.get_or_create(name='React', defaults={'category': 'Frontend', 'proficiency_level': 90})
    s2, _ = Skill.objects.get_or_create(name='Django', defaults={'category': 'Backend', 'proficiency_level': 85})
    s3, _ = Skill.objects.get_or_create(name='Tailwind CSS', defaults={'category': 'Frontend', 'proficiency_level': 95})
    s4, _ = Skill.objects.get_or_create(name='TypeScript', defaults={'category': 'Frontend', 'proficiency_level': 80})

    # Create Project
    print("Seeding Projects...")
    p1, created = Project.objects.get_or_create(
        title='E-Commerce Platform',
        defaults={
            'description': 'A full-featured e-commerce platform built with React and Django, featuring secure payments, user authentication, and an intuitive admin dashboard.',
            'repository_url': 'https://github.com/example/ecommerce',
            'live_url': 'https://example-ecommerce.com'
        }
    )
    if created:
        p1.technologies.add(s1, s2, s3)

    p2, created = Project.objects.get_or_create(
        title='AI Startup Landing Page',
        defaults={
            'description': 'A modern, high-converting landing page for an AI startup. Features subtle parallax animations and glassmorphism UI.',
            'repository_url': 'https://github.com/example/landing-page',
            'live_url': 'https://example-ai-startup.com'
        }
    )
    if created:
        p2.technologies.add(s1, s3, s4)

    # Create Experience
    print("Seeding Experience...")
    Experience.objects.get_or_create(
        company='Tech Innovations Inc.',
        role='Full Stack Developer',
        defaults={
            'start_date': date(2023, 1, 15),
            'end_date': None,
            'description': 'Led the core development of scalable internal platforms using React and Django. Implemented REST APIs and optimized database queries.'
        }
    )
    
    Experience.objects.get_or_create(
        company='Digital Agency X',
        role='Frontend Engineer',
        defaults={
            'start_date': date(2021, 6, 1),
            'end_date': date(2022, 12, 31),
            'description': 'Developed responsive web applications for enterprise clients. Collaborated closely with UI/UX designers to implement high fidelity mockups.'
        }
    )

    print("Database seeded successfully!")

if __name__ == '__main__':
    run_seed()
