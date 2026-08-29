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
email = os.environ.get('DJANGO_ADMIN_EMAIL', '')
password = os.environ.get('DJANGO_ADMIN_PASSWORD')

print('Admin username configured:', username)
print('Admin email configured:', email)

if username and password:
    user, created = User.objects.get_or_create(
        username=username
    )

    user.email = email
    user.is_staff = True
    user.is_superuser = True
    user.set_password(password)
    user.save()

    if created:
        print('ADMIN USER CREATED SUCCESSFULLY:', username)
    else:
        print('ADMIN USER UPDATED SUCCESSFULLY:', username)
else:
    print('ERROR: DJANGO_ADMIN_USERNAME or DJANGO_ADMIN_PASSWORD is missing')
"