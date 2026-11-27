import re
from django import forms
from django.utils import timezone
from .models import Service, Submission

class SubmissionForm(forms.ModelForm):
    request_id = forms.UUIDField()
    consent = forms.BooleanField(required=True,error_messages={'required':'Autoriza el contacto para gestionar tu solicitud.'})
    class Meta:
        model = Submission
        fields=['request_id','kind','full_name','phone','email','organization','service','preferred_date','preferred_time','address','district','location_reference','subject','message','consent']
    def __init__(self,*args,**kwargs):
        super().__init__(*args,**kwargs)
        self.fields['service'].queryset=Service.objects.filter(active=True)
        self.fields['service'].required=self.data.get('kind')!='contact'
        self.fields['phone'].required=self.data.get('kind')!='contact'
    def clean_full_name(self):
        name=' '.join(self.cleaned_data['full_name'].split())
        if len(name)<3:raise forms.ValidationError('Escribe tu nombre completo.')
        return name
    def clean_phone(self):
        if not self.cleaned_data.get('phone') and self.data.get('kind')=='contact':return ''
        phone=re.sub(r'[\s().-]','',self.cleaned_data['phone'])
        if re.fullmatch(r'9\d{8}',phone):return '+51'+phone
        if re.fullmatch(r'\+519\d{8}',phone):return phone
        if re.fullmatch(r'\+(?!51)\d{8,15}',phone):return phone
        raise forms.ValidationError('Usa un celular peruano de 9 dígitos o incluye el código internacional con +.')
    def clean_preferred_date(self):
        day=self.cleaned_data.get('preferred_date')
        if day and day<timezone.localdate():raise forms.ValidationError('Selecciona hoy o una fecha posterior.')
        return day
    def clean(self):
        data=super().clean()
        if data.get('kind')=='company' and not data.get('organization','').strip():self.add_error('organization','Indica el nombre de la empresa.')
        if data.get('kind')=='contact':
            if not data.get('email'):self.add_error('email','Indica tu correo para responder tu consulta.')
            if not data.get('subject','').strip():self.add_error('subject','Indica el asunto de tu consulta.')
            if not data.get('message','').strip():self.add_error('message','Escribe tu consulta para poder atenderla.')
        service=data.get('service')
        if service and service.slug=='atencion-a-domicilio':
            if not data.get('address','').strip():self.add_error('address','Indica la dirección para coordinar la atención.')
            if not data.get('district','').strip():self.add_error('district','Indica el distrito para consultar la cobertura.')
        return data
