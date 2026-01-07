import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PropertiesService } from '../properties/properties.service';
import { ToastController } from '@ionic/angular';
import { Property } from '../shared/interface/property';

@Component({
    selector: 'app-admin',
    templateUrl: './admin.page.html',
    styleUrls: ['./admin.page.css'],
    standalone: false
})
export class AdminPage implements OnInit {
    propertyForm: FormGroup;
    selectedImages: File[] = [];
    isSubmitting = signal(false);

    constructor(
        private fb: FormBuilder,
        private propertiesService: PropertiesService,
        private toastController: ToastController
    ) {
        this.propertyForm = this.fb.group({
            name: ['', [Validators.required, Validators.minLength(4)]],
            address: ['', Validators.required],
            description: ['', [Validators.required, Validators.minLength(10)]],
            type: ['residential', Validators.required],
            transactionType: ['sale', Validators.required],
            price: ['', [Validators.required, Validators.min(0)]],
            paymentFrequency: ['monthly'],
            currency: ['USD', Validators.required],
            contactNumber: ['', Validators.required],
            contactEmail: ['', [Validators.required, Validators.email]],
            lat: ['', Validators.required],
            lng: ['', Validators.required],
            features: ['']
        });
    }

    ngOnInit() {
        // Check if user is admin
        // You can add admin check logic here
    }

    onImageSelect(event: any) {
        const files: File[] = Array.from(event.target.files);
        this.selectedImages = files;
    }

    async onSubmit() {
        if (this.propertyForm.invalid) {
            this.showToast('يرجى ملء جميع الحقول المطلوبة', 'danger');
            return;
        }

        this.isSubmitting.set(true);

        try {
            const formValue = this.propertyForm.value;

            // Create property object
            const property: Partial<Property> = {
                name: formValue.name,
                address: formValue.address,
                description: formValue.description,
                type: formValue.type,
                transactionType: formValue.transactionType,
                position: {
                    lat: parseFloat(formValue.lat),
                    lng: parseFloat(formValue.lng)
                },
                price: parseFloat(formValue.price),
                paymentFrequency: formValue.transactionType === 'rent' ? formValue.paymentFrequency : undefined,
                currency: formValue.currency,
                contactNumber: formValue.contactNumber,
                contactEmail: formValue.contactEmail,
                features: formValue.features ? formValue.features.split(',').map((f: string) => f.trim()) : []
            };

            // Add property
            const result = await this.propertiesService.addProperty(property as Property);

            if (result.status === 201 && result.data) {
                // Upload images if any
                if (this.selectedImages.length > 0) {
                    await this.propertiesService.addPropertyImage(
                        this.selectedImages,
                        result.data.property_id
                    );
                }

                this.showToast('تم إضافة العقار بنجاح!', 'success');
                this.propertyForm.reset();
                this.selectedImages = [];
            } else {
                this.showToast('خطأ في إضافة العقار', 'danger');
            }
        } catch (error) {
            console.error(error);
            this.showToast('حدث خطأ أثناء إضافة العقار', 'danger');
        } finally {
            this.isSubmitting.set(false);
        }
    }

    private async showToast(message: string, color: string) {
        const toast = await this.toastController.create({
            message,
            duration: 3000,
            color,
            position: 'top'
        });
        toast.present();
    }
}
