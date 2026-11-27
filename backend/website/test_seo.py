from django.test import TestCase,override_settings
from .seo import apply_metadata

class PublicMetadataTests(TestCase):
    @override_settings(PUBLIC_SITE_URL='',PUBLIC_INDEXING_ENABLED=False)
    def test_review_site_not_indexable(self):
        self.assertIn('Disallow: /\n',self.client.get('/robots.txt').content.decode())
        self.assertNotIn('<url>',self.client.get('/sitemap.xml').content.decode())

    @override_settings(PUBLIC_SITE_URL='https://clinica.example',PUBLIC_INDEXING_ENABLED=True)
    def test_canonical_uses_configured_domain_and_private_paths_excluded(self):
        html='<head><meta name="robots" content="noindex,nofollow"/></head>'
        self.assertIn('https://clinica.example/servicios/',apply_metadata(html,'/servicios/'))
        self.assertIn('index,follow',apply_metadata(html,'/servicios/'))
        self.assertIn('noindex,nofollow',apply_metadata(html,'/archivo/'))
        self.assertNotIn('canonical',apply_metadata(html,'/archivo/'))
        self.assertIn('https://clinica.example/sitemap.xml',self.client.get('/robots.txt').content.decode())

    @override_settings(DEBUG=False,SECURE_SSL_REDIRECT=False)
    def test_home_route_exists_in_production(self):
        self.assertEqual(self.client.get('/').status_code,200)
