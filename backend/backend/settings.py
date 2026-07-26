"""
Django settings for backend project.
"""

from pathlib import Path
from datetime import timedelta

BASE_DIR = Path(__file__).resolve().parent.parent

# SECURITY
SECRET_KEY = 'django-insecure-_+pdb2e+g@popeilyb2eb59t!9&zlc*v86^)u1-9nb(y+d4vp_'

DEBUG = True

ALLOWED_HOSTS = [
    '127.0.0.1',
    'localhost',
    '10.0.2.2',
]



# ===========================
# INSTALLED APPS
# ===========================

INSTALLED_APPS = [

    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',

    'corsheaders',

    'rest_framework',
    'rest_framework_simplejwt',

    'drf_spectacular',

    'django_filters',

    'users',
    'society',
    'emergency_contacts',
    'sos_alert',
    'notification_center',
    'drf_yasg'

]


# ===========================
# MIDDLEWARE
# ===========================

MIDDLEWARE = [

    'django.middleware.security.SecurityMiddleware',

    'corsheaders.middleware.CorsMiddleware',

    'django.contrib.sessions.middleware.SessionMiddleware',

    'django.middleware.common.CommonMiddleware',

    'django.middleware.csrf.CsrfViewMiddleware',

    'django.contrib.auth.middleware.AuthenticationMiddleware',

    'django.contrib.messages.middleware.MessageMiddleware',

    'django.middleware.clickjacking.XFrameOptionsMiddleware',

]


ROOT_URLCONF = 'backend.urls'


# ===========================
# TEMPLATES
# ===========================

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',

        'DIRS': [],

        'APP_DIRS': True,

        'OPTIONS': {

            'context_processors': [

                'django.template.context_processors.request',

                'django.contrib.auth.context_processors.auth',

                'django.contrib.messages.context_processors.messages',

            ],

        },

    },

]


WSGI_APPLICATION = 'backend.wsgi.application'


# ===========================
# DATABASE
# ===========================

DATABASES = {

    'default': {

        'ENGINE': 'django.db.backends.postgresql',

        'NAME': 'careconnect_db',

        'USER': 'postgres',

        'PASSWORD': '9182',

        'HOST': 'localhost',

        'PORT': '5432',

    }

}


# ===========================
# PASSWORD VALIDATION
# ===========================

AUTH_PASSWORD_VALIDATORS = [

    {
        'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator',
    },

    {
        'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator',
    },

    {
        'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator',
    },

    {
        'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator',
    },

]


# ===========================
# INTERNATIONALIZATION
# ===========================

LANGUAGE_CODE = 'en-us'

TIME_ZONE = 'UTC'

USE_I18N = True

USE_TZ = True


# ===========================
# STATIC FILES
# ===========================

STATIC_URL = 'static/'

DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'
import firebase.firebase_config

# ===========================
# CUSTOM USER MODEL
# ===========================

AUTH_USER_MODEL = 'users.User'


# ===========================
# REST FRAMEWORK
# ===========================

REST_FRAMEWORK = {

    'DEFAULT_SCHEMA_CLASS':
        'drf_spectacular.openapi.AutoSchema',

    'DEFAULT_AUTHENTICATION_CLASSES': (

        'rest_framework_simplejwt.authentication.JWTAuthentication',

    ),

    'DEFAULT_PERMISSION_CLASSES': (

        'rest_framework.permissions.IsAuthenticated',

    ),

}


# ===========================
# SIMPLE JWT
# ===========================

SIMPLE_JWT = {

    'ACCESS_TOKEN_LIFETIME': timedelta(minutes=60),

    'REFRESH_TOKEN_LIFETIME': timedelta(days=1),

}


# ===========================
# SWAGGER
# ===========================

SPECTACULAR_SETTINGS = {

    'TITLE': 'CareConnect API',

    'DESCRIPTION': 'CareConnect Backend APIs',

    'VERSION': '1.0.0',

    'SERVE_INCLUDE_SCHEMA': False,

    'COMPONENT_SPLIT_REQUEST': True,

    'SECURITY': [

        {
            'BearerAuth': [],
        }

    ],

    'SECURITY_SCHEMES': {

        'BearerAuth': {

            'type': 'http',

            'scheme': 'bearer',

            'bearerFormat': 'JWT',

        }

    },

}


# ===========================
# CORS
# ===========================

CORS_ALLOW_ALL_ORIGINS = True
MEDIA_URL = "/media/"
MEDIA_ROOT = BASE_DIR / "media"