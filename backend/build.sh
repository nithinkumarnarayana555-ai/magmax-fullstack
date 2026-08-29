#!/usr/bin/env bash
set -o errexit

python -m pip install -r requirements.txt

python manage.py collectstatic --no-input

python manage.py migrate

python manage.py shell -c "
from django.contrib.auth import get_user_model
import os

User = get_user_model()

username = os.environ.get('DJANGO_ADMIN_USERNAME')
email = os.environ.get('DJANGO_ADMIN_EMAIL')
password = os.environ.get('DJANGO_ADMIN_PASSWORD')

if not username or not password:
    raise Exception('DJANGO_ADMIN_USERNAME and DJANGO_ADMIN_PASSWORD must be set')

user, created = User.objects.get_or_create(
    username=username,
    defaults={
        'email': email or '',
        'is_staff': True,
        'is_superuser': True,
    }
)

user.email = email or user.email
user.is_staff = True
user.is_superuser = True
user.set_password(password)
user.save()

print('Production admin credentials configured successfully.')
"