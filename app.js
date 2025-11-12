let currentPage = 1;
let relatives = [];
let conditions = [];
let admissions = [];
let records = JSON.parse(localStorage.getItem('medicalRecords')) || [];
let editingRecordId = null;

const pages = document.querySelectorAll('.form-page');
const steps = document.querySelectorAll('.step');
const progressBar = document.querySelector('.progress-bar');

const nextToPage2 = document.getElementById('nextToPage2');
const nextToPage3 = document.getElementById('nextToPage3');
const nextToPage4 = document.getElementById('nextToPage4');
const backToPage1 = document.getElementById('backToPage1');
const backToPage2 = document.getElementById('backToPage2');
const backToPage3 = document.getElementById('backToPage3');
const saveRecord = document.getElementById('saveRecord');
const cancelBtn = document.getElementById('cancelBtn');

const addRelative = document.getElementById('addRelative');
const addCondition = document.getElementById('addCondition');
const addAdmission = document.getElementById('addAdmission');

const relativesList = document.getElementById('relativesList');
const conditionsList = document.getElementById('conditionsList');
const admissionsList = document.getElementById('admissionsList');

const recordsSection = document.getElementById('recordsSection');
const recordsList = document.getElementById('recordsList');

document.addEventListener('DOMContentLoaded', function() {
    updateProgressBar();
    displayRecords();

    nextToPage2.addEventListener('click', function() {
        if (validatePage1()) {
            navigateToPage(2);
        }
    });
    
    nextToPage3.addEventListener('click', function() {
        navigateToPage(3);
    });
    
    nextToPage4.addEventListener('click', function() {
        navigateToPage(4);
    });
    
    backToPage1.addEventListener('click', function() {
        navigateToPage(1);
    });
    
    backToPage2.addEventListener('click', function() {
        navigateToPage(2);
    });
    
    backToPage3.addEventListener('click', function() {
        navigateToPage(3);
    });
    
    saveRecord.addEventListener('click', saveMedicalRecord);
    cancelBtn.addEventListener('click', resetForm);

    addRelative.addEventListener('click', addRelativeItem);
    addCondition.addEventListener('click', addConditionItem);
    addAdmission.addEventListener('click', addAdmissionItem);
});

function navigateToPage(pageNumber) {
    pages[currentPage - 1].classList.remove('active');
    steps[currentPage - 1].classList.remove('active');

    pages[pageNumber - 1].classList.add('active');
    steps[pageNumber - 1].classList.add('active');
 
    currentPage = pageNumber;

    updateProgressBar();
}

function updateProgressBar() {
    const progressPercentage = ((currentPage - 1) / 3) * 100;
    progressBar.style.setProperty('--progress-width', progressPercentage + '%');

    steps.forEach((step, index) => {
        if (index < currentPage - 1) {
            step.classList.add('completed');
        } else {
            step.classList.remove('completed');
        }
    });
}

function validatePage1() {
    const form = document.getElementById('personalDataForm');
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.style.borderColor = 'red';
            isValid = false;
        } else {
            field.style.borderColor = '#ddd';
        }
    });
    
    if (!isValid) {
        alert('Por favor, complete todos los campos obligatorios en la página de Datos Personales.');
    }
    
    return isValid;
}

function addRelativeItem() {
    const name = document.getElementById('relativeName').value;
    const relationship = document.getElementById('relationship').value;
    const age = document.getElementById('relativeAge').value;
    
    if (!name || !relationship || !age) {
        alert('Por favor, complete todos los campos del familiar.');
        return;
    }
    
    const relative = {
        id: Date.now(),
        name,
        relationship,
        age
    };
    
    relatives.push(relative);
    updateRelativesList();

    document.getElementById('relativeName').value = '';
    document.getElementById('relationship').value = '';
    document.getElementById('relativeAge').value = '';
}

function updateRelativesList() {
    if (relatives.length === 0) {
        relativesList.innerHTML = '<div class="empty-message">No se han agregado familiares</div>';
        return;
    }
    
    relativesList.innerHTML = '';
    relatives.forEach(relative => {
        const item = document.createElement('div');
        item.className = 'list-item';
        item.innerHTML = `
            <div class="list-item-content">
                <strong>${relative.name}</strong> - ${relative.relationship} (${relative.age} años)
            </div>
            <div class="list-item-actions">
                <button class="btn btn-danger" onclick="removeRelative(${relative.id})">Eliminar</button>
            </div>
        `;
        relativesList.appendChild(item);
    });
}

function removeRelative(id) {
    relatives = relatives.filter(relative => relative.id !== id);
    updateRelativesList();
}

function addConditionItem() {
    const name = document.getElementById('conditionName').value;
    const duration = document.getElementById('conditionDuration').value;
    const details = document.getElementById('conditionDetails').value;
    
    if (!name || !duration) {
        alert('Por favor, complete al menos el nombre de la condición y el tiempo.');
        return;
    }
    
    const condition = {
        id: Date.now(),
        name,
        duration,
        details
    };
    
    conditions.push(condition);
    updateConditionsList();

    document.getElementById('conditionName').value = '';
    document.getElementById('conditionDuration').value = '';
    document.getElementById('conditionDetails').value = '';
}

function updateConditionsList() {
    if (conditions.length === 0) {
        conditionsList.innerHTML = '<div class="empty-message">No se han agregado condiciones</div>';
        return;
    }
    
    conditionsList.innerHTML = '';
    conditions.forEach(condition => {
        const item = document.createElement('div');
        item.className = 'list-item';
        item.innerHTML = `
            <div class="list-item-content">
                <strong>${condition.name}</strong> - ${condition.duration}
                ${condition.details ? `<br><small>${condition.details}</small>` : ''}
            </div>
            <div class="list-item-actions">
                <button class="btn btn-danger" onclick="removeCondition(${condition.id})">Eliminar</button>
            </div>
        `;
        conditionsList.appendChild(item);
    });
}

function removeCondition(id) {
    conditions = conditions.filter(condition => condition.id !== id);
    updateConditionsList();
}

function addAdmissionItem() {
    const date = document.getElementById('admissionDate').value;
    const center = document.getElementById('medicalCenter').value;
    const diagnosis = document.getElementById('diagnosis').value;
    
    if (!date || !center || !diagnosis) {
        alert('Por favor, complete todos los campos del internamiento.');
        return;
    }
    
    const admission = {
        id: Date.now(),
        date,
        center,
        diagnosis
    };
    
    admissions.push(admission);
    updateAdmissionsList();

    document.getElementById('admissionDate').value = '';
    document.getElementById('medicalCenter').value = '';
    document.getElementById('diagnosis').value = '';
}

function updateAdmissionsList() {
    if (admissions.length === 0) {
        admissionsList.innerHTML = '<div class="empty-message">No se han agregado internamientos</div>';
        return;
    }
    
    admissionsList.innerHTML = '';
    admissions.forEach(admission => {
        const item = document.createElement('div');
        item.className = 'list-item';
        item.innerHTML = `
            <div class="list-item-content">
                <strong>${formatDate(admission.date)}</strong> - ${admission.center}
                <br><small>${admission.diagnosis}</small>
            </div>
            <div class="list-item-actions">
                <button class="btn btn-danger" onclick="removeAdmission(${admission.id})">Eliminar</button>
            </div>
        `;
        admissionsList.appendChild(item);
    });
}

function removeAdmission(id) {
    admissions = admissions.filter(admission => admission.id !== id);
    updateAdmissionsList();
}

function saveMedicalRecord() {
    if (relatives.length === 0) {
        if (!confirm('No ha agregado ningún familiar. ¿Desea continuar de todas formas?')) {
            return;
        }
    }
    
    if (conditions.length === 0) {
        if (!confirm('No ha agregado ninguna condición pre-existente. ¿Desea continuar de todas formas?')) {
            return;
        }
    }
    
    if (admissions.length === 0) {
        if (!confirm('No ha agregado ningún internamiento. ¿Desea continuar de todas formas?')) {
            return;
        }
    }
    
    const personalData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        idNumber: document.getElementById('idNumber').value,
        birthDate: document.getElementById('birthDate').value,
        gender: document.getElementById('gender').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        email: document.getElementById('email').value
    };
    
    const record = {
        id: editingRecordId || Date.now(),
        personalData,
        relatives: [...relatives],
        conditions: [...conditions],
        admissions: [...admissions],
        createdAt: editingRecordId ? records.find(r => r.id === editingRecordId)?.createdAt || new Date().toISOString() : new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    
    if (editingRecordId) {
        const index = records.findIndex(r => r.id === editingRecordId);
        if (index !== -1) {
            records[index] = record;
        }
    } else {
        records.push(record);
    }

    localStorage.setItem('medicalRecords', JSON.stringify(records));
    
    alert(editingRecordId ? 'Registro actualizado correctamente.' : 'Registro guardado correctamente.');

    resetForm();
    displayRecords();
}

function displayRecords() {
    if (records.length === 0) {
        recordsList.innerHTML = '<div class="empty-message">No hay registros guardados</div>';
        return;
    }
    
    recordsList.innerHTML = '';
    records.forEach(record => {
        const recordItem = document.createElement('div');
        recordItem.className = 'record-item';
        recordItem.innerHTML = `
            <div class="record-header">
                <div class="record-name">${record.personalData.firstName} ${record.personalData.lastName}</div>
                <div class="record-actions">
                    <button class="btn btn-primary" onclick="editRecord(${record.id})">Editar</button>
                    <button class="btn btn-danger" onclick="deleteRecord(${record.id})">Eliminar</button>
                </div>
            </div>
            <div class="record-details">
                <div class="detail-item">
                    <span class="detail-label">ID:</span> ${record.personalData.idNumber}
                </div>
                <div class="detail-item">
                    <span class="detail-label">Fecha Nac.:</span> ${formatDate(record.personalData.birthDate)}
                </div>
                <div class="detail-item">
                    <span class="detail-label">Género:</span> ${record.personalData.gender}
                </div>
                <div class="detail-item">
                    <span class="detail-label">Teléfono:</span> ${record.personalData.phone}
                </div>
                <div class="detail-item">
                    <span class="detail-label">Familiares:</span> ${record.relatives.length}
                </div>
                <div class="detail-item">
                    <span class="detail-label">Condiciones:</span> ${record.conditions.length}
                </div>
                <div class="detail-item">
                    <span class="detail-label">Internamientos:</span> ${record.admissions.length}
                </div>
            </div>
        `;
        recordsList.appendChild(recordItem);
    });
}

function editRecord(id) {
    const record = records.find(r => r.id === id);
    if (!record) return;

    document.getElementById('firstName').value = record.personalData.firstName;
    document.getElementById('lastName').value = record.personalData.lastName;
    document.getElementById('idNumber').value = record.personalData.idNumber;
    document.getElementById('birthDate').value = record.personalData.birthDate;
    document.getElementById('gender').value = record.personalData.gender;
    document.getElementById('phone').value = record.personalData.phone;
    document.getElementById('address').value = record.personalData.address;
    document.getElementById('email').value = record.personalData.email;

    relatives = [...record.relatives];
    conditions = [...record.conditions];
    admissions = [...record.admissions];
    
    updateRelativesList();
    updateConditionsList();
    updateAdmissionsList();

    editingRecordId = id;
    saveRecord.textContent = 'Actualizar Registro';

    navigateToPage(1);

    window.scrollTo(0, 0);
}

function deleteRecord(id) {
    if (confirm('¿Está seguro de que desea eliminar este registro? Esta acción no se puede deshacer.')) {
        records = records.filter(record => record.id !== id);
        localStorage.setItem('medicalRecords', JSON.stringify(records));
        displayRecords();
    }
}

function resetForm() {
    document.getElementById('personalDataForm').reset();
    relatives = [];
    conditions = [];
    admissions = [];
    editingRecordId = null;
    
    updateRelativesList();
    updateConditionsList();
    updateAdmissionsList();
    
    saveRecord.textContent = 'Guardar Registro';
    navigateToPage(1);
}

function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES');
}