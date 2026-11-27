from pathlib import Path
from django import forms
from django.conf import settings
from .models import Service, Professional

def image_choices(current=''):
    root = settings.BASE_DIR.parent / 'frontend/public/images'
    files = sorted(p.relative_to(root).as_posix() for p in root.rglob('*') if p.is_file() and p.suffix.lower() in {'.png','.jpg','.jpeg','.webp'} and '-640.' not in p.name)
    if current and current not in files:
        files.append(current)
    return [('', 'Conservar imagen del diseño/original')] + [(name, name) for name in files]

class ImageLibraryForm(forms.ModelForm):
    def __init__(self,*args,**kwargs):
        super().__init__(*args,**kwargs)
        field=self.fields['image_override']
        self.fields['image_override']=forms.ChoiceField(required=False,label=field.label,help_text=field.help_text,choices=image_choices(self.instance.image_override))

class ServiceEditorForm(ImageLibraryForm):
    def __init__(self,*args,**kwargs):
        super().__init__(*args,**kwargs)
        choices=[('especialidad','Especialidad médica'),('laboratorio','Laboratorio'),('diagnostico','Diagnóstico por imágenes'),('empresas','Salud ocupacional / empresas'),('odontologia','Odontología'),('domicilio','Atención a domicilio'),('asistencial','Salud asistencial'),('examen','Otros exámenes')]
        current=self.instance.category
        if current and current not in dict(choices):choices.append((current,current))
        self.fields['category']=forms.ChoiceField(label='Categoría',choices=choices)
    class Meta:
        model=Service
        fields='__all__'
        widgets={'description':forms.Textarea(attrs={'rows':3}),'highlights':forms.Textarea(attrs={'rows':6})}

class ProfessionalEditorForm(ImageLibraryForm):
    class Meta:
        model=Professional
        fields='__all__'
