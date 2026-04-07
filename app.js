document.addEventListener('DOMContentLoaded', () => {
    // 0. Modal de Guía Rápida (Dummies)
    const helpBtn = document.getElementById('helpBtn');
    const closeHelpBtn = document.getElementById('closeHelpBtn');
    const gotItBtn = document.getElementById('gotItBtn');
    const helpModal = document.getElementById('helpModal');

    helpBtn.addEventListener('click', (e) => { e.preventDefault(); helpModal.style.display = 'flex'; });
    closeHelpBtn.addEventListener('click', () => helpModal.style.display = 'none');
    gotItBtn.addEventListener('click', () => helpModal.style.display = 'none');

    // Cerrar al dar click afuera
    window.addEventListener('click', (e) => {
        if(e.target === helpModal) helpModal.style.display = 'none';
    });

    // 1. Integración de Base de Datos
    const courseSelector = document.getElementById('courseSelector');
    const courseCode = document.getElementById('courseCode');
    const creditsInput = document.getElementById('credits');
    const generalObj = document.getElementById('generalObj');
    const raContainer = document.getElementById('raContainer');
    const unitsContainer = document.getElementById('unitsContainer');
    
    const valTotal = document.getElementById('valTotal');
    const valSinc = document.getElementById('valSinc');
    const valAsinc = document.getElementById('valAsinc');

    // Poblar Selector
    esufaDatabase.forEach(course => {
        const option = document.createElement('option');
        option.value = course.id;
        // Si el nombre es igual al ID, solo mostrar una vez
        option.textContent = (course.name === course.id || !course.name) ? course.id : `${course.name} [${course.id}]`;
        courseSelector.appendChild(option);
    });

    function calculateHours(creditsNum) {
        const total = creditsNum * 48;
        const sinc = creditsNum * 16;
        const asinc = creditsNum * 32;

        valTotal.textContent = `${total}h`;
        valSinc.textContent = `${sinc}h`;
        valAsinc.textContent = `${asinc}h`;
    }

    // Helper functions para UI
    const addRABtn = document.getElementById('addRABtn');
    const addUnitBtn = document.getElementById('addUnitBtn');

    function createRAItem(textValue = "") {
        const currentCount = raContainer.children.length + 1;
        const div = document.createElement('div');
        div.className = 'ra-item';
        div.innerHTML = `
            <button type="button" class="remove-btn" title="Eliminar RAP"><i class="fa-solid fa-trash-can"></i></button>
            <div class="form-group" style="margin-bottom: 0;">
                <label>Verbo de Desempeño + Objeto + Contexto (RAP ${currentCount})</label>
                <input type="text" value="${textValue}" placeholder="Ej: Analizar los conceptos aeronáuticos..." required>
            </div>
        `;
        div.querySelector('.remove-btn').addEventListener('click', () => div.remove());
        raContainer.appendChild(div);
    }

    function createUnitItem(unitData = {}) {
        const currentCount = unitsContainer.children.length + 1;
        const title = unitData.title || `Unidad ${currentCount}: Nueva Unidad`;
        const themes = unitData.themes || "";
        const sinc = unitData.sincId || "";
        const asinc = unitData.asincId || "";
        const evalStr = unitData.evalId || "";
        const instStr = unitData.instId || ""; // Nuevo Instrumento
        const recStr = unitData.recId || "";

        const div = document.createElement('div');
        div.className = 'unit-item';
        div.innerHTML = `
            <button type="button" class="remove-btn" title="Eliminar Unidad"><i class="fa-solid fa-trash-can"></i></button>
            <div class="form-group" style="border-bottom: 2px solid var(--secondary-color); padding-bottom: 10px;">
                <label><i class="fa-solid fa-folder-open"></i> Módulo / Unidad Temática (Incluye todos sus temas)</label>
                <input type="text" class="unit-title-input" value="${title} - Temas: ${themes}" required>
            </div>
            
            <div class="grid-2">
                <div class="form-group">
                    <label><i class="fa-solid fa-laptop"></i> Enseñanza Sincrónica (Docente)</label>
                    <textarea class="ai-sinc" rows="3" placeholder="Click en Asistente IA para generar actividades alineadas al TGA...">${sinc}</textarea>
                </div>
                <div class="form-group">
                    <label><i class="fa-solid fa-cloud"></i> Aprendizaje Asincrónico (Estudiante)</label>
                    <textarea class="ai-asinc" rows="3" placeholder="Click en Asistente IA para generar actividades en AVA...">${asinc}</textarea>
                </div>
            </div>

            <div class="grid-3" style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 15px;">
                <div class="form-group" style="margin-bottom:0;">
                    <label>Evidencia de Aprendizaje</label>
                    <input type="text" class="ai-eval" value="${evalStr}" placeholder="Ej: Documento técnico, Video">
                </div>
                <div class="form-group" style="margin-bottom:0;">
                    <label>Instrumento de Eval. (Rúbrica...)</label>
                    <input type="text" class="ai-inst" value="${instStr}" placeholder="Ej: Rúbrica, Lista de cotejo">
                </div>
                <div class="form-group" style="margin-bottom:0;">
                    <label>Recursos Digitales</label>
                    <input type="text" class="ai-rec" value="${recStr}" placeholder="Ej: PDF interactivo, Simulador">
                </div>
            </div>
        `;

        div.querySelector('.remove-btn').addEventListener('click', () => div.remove());
        unitsContainer.appendChild(div);
    }

    addRABtn.addEventListener('click', () => createRAItem(""));
    addUnitBtn.addEventListener('click', () => createUnitItem({}));

    // 2. Comportamiento al Seleccionar Materia de la DB
    courseSelector.addEventListener('change', (e) => {
        const selectedId = e.target.value;
        const customCourseGroup = document.getElementById('customCourseGroup');
        
        if (selectedId === 'NUEVA') {
            customCourseGroup.style.display = 'block';
        } else {
            customCourseGroup.style.display = 'none';
        }

        const selectedCourse = esufaDatabase.find(c => c.id === selectedId);
        
        if(selectedCourse) {
            // Llenar Datos Generales
            courseCode.value = selectedCourse.id;
            creditsInput.value = selectedCourse.credits;
            calculateHours(selectedCourse.credits);
            generalObj.value = selectedCourse.objective;

            // Limpiar e Insertar Elementos Presenciales (RAP y Unidades)
            raContainer.innerHTML = '';
            selectedCourse.ra.forEach(raText => createRAItem(raText));

            unitsContainer.innerHTML = '';
            selectedCourse.units.forEach(unit => createUnitItem(unit));
        }
    });

    creditsInput.addEventListener('input', () => calculateHours(parseInt(creditsInput.value) || 1));

    // 3. IA Híbrida: Conexión Real a Google Gemini vía Proxy Serverless
    const aiGenerateBtn = document.getElementById('aiGenerateBtn');
    aiGenerateBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        
        if(!courseSelector.value) {
            alert('Por favor seleccione una asignatura primero para cargar su base temática.');
            return;
        }

        // 3.1 Recolectar Contexto Local de la UI
        let courseName = courseSelector.options[courseSelector.selectedIndex].text;
        if(courseSelector.value === 'NUEVA') {
            courseName = document.getElementById('customCourseName').value || 'Asignatura Nueva';
        }
        
        const raInputs = document.querySelectorAll('.ra-item input[type="text"]');
        const raArray = Array.from(raInputs).map(input => input.value);
        
        const unitItems = document.querySelectorAll('.unit-item');
        const unitsData = Array.from(unitItems).map(item => {
            return item.querySelector('.unit-title-input').value; // Ej: "Unidad 1 - Temas: Intro..."
        });

        // 3.2 Preparar UI de "Cargando"
        const originalHtml = aiGenerateBtn.innerHTML;
        aiGenerateBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Conectando al Asistente (Gemini)...';
        aiGenerateBtn.disabled = true;

        try {
            // URL OFICIAL DE SU WORKER EN CLOUDFLARE
            const WORKER_URL = "https://syllabus-worker.monicacastillaluna.workers.dev";
            
            // Petición real al servidor seguro que contactará a Gemini
            const response = await fetch(WORKER_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ courseName, raArray, unitsData })
            });

            if(!response.ok) {
                const errText = await response.text();
                throw new Error(`Fallo en la comunicación con el Servidor API: ${errText}`);
            }
            
            // Parseamoo el JSON exacto devuelto por Gemini a través del Worker
            const geminiResponse = await response.json(); 

            // 3.3 Rellenar la interfaz con la respuesta exitosa JSON de Gemini
            
            // Re-escribir RAPs
            if(geminiResponse.updatedRAs) {
                geminiResponse.updatedRAs.forEach((newRA, idx) => {
                    if(raInputs[idx]) raInputs[idx].value = newRA;
                });
            }

            // Re-escribir Unidades (Enseñanza/Asinc/Eval/Inst/Rec)
            if(geminiResponse.updatedUnits) {
                unitItems.forEach((item, idx) => {
                    const aiData = geminiResponse.updatedUnits[idx];
                    if(!aiData) return;
                    item.querySelector('.ai-sinc').value = aiData.sinc || "";
                    item.querySelector('.ai-asinc').value = aiData.asinc || "";
                    item.querySelector('.ai-eval').value = aiData.eval || "";
                    item.querySelector('.ai-inst').value = aiData.inst || 'Rúbrica de evaluación';
                    item.querySelector('.ai-rec').value = aiData.rec || "";
                });
            }

            alert('¡Alineación Exitosa!\n\n1. RAPs ajustados a Ambientes Virtuales.\n2. Actividades y EVALUACIONES AUTÉNTICAS (con sus instrumentos) generadas.');

        } catch (error) {
            console.error(error);
            alert("Error con el Asistente IA: " + error.message);
        } finally {
            aiGenerateBtn.innerHTML = originalHtml;
            aiGenerateBtn.disabled = false;
        }
    });

    // 4. Lógica de Exportación a Word (DOCX en el Navegador)
    const exportPedagogyBtn = document.getElementById('exportPedagogyBtn');
    const exportEsufaBtn = document.getElementById('exportEsufaBtn');

    // Botón 1: Diseño Pedagógico Puro (Resumen para el Docente)
    exportPedagogyBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        
        try {
            const courseValue = courseSelector.value;
            let courseName = courseSelector.options[courseSelector.selectedIndex].text;
            if(courseValue === 'NUEVA') courseName = document.getElementById('customCourseName').value || 'Nueva Asignatura';

            const raInputs = document.querySelectorAll('.ra-item input[type="text"]');
            const unitItems = document.querySelectorAll('.unit-item');

            // Acceso seguro a librerías globales
            const docxLib = window.docx;
            const saver = window.saveAs;

            if (!docxLib || !saver) {
                alert("🔴 ERROR: Las librerías de Word no están listas.\n\n" +
                      "Solución: Verifique que tiene conexión a internet. Si está usando Chrome localmente (file://), intente abrir el archivo con Edge o suba la carpeta a un servidor.");
                return;
            }
            
            const { Document, Packer, Paragraph, TextRun, HeadingLevel } = docxLib;

            const docChildren = [
                new Paragraph({
                    text: `DISEÑO PEDAGÓGICO VIRTUAL: ${courseName}`,
                    heading: HeadingLevel.HEADING_1,
                }),
                new Paragraph({ text: "", spacing: { after: 200 } }),
                new Paragraph({ text: "1. RESULTADOS DE APRENDIZAJE ACTUALIZADOS (RAPs)", heading: HeadingLevel.HEADING_2 }),
            ];

            raInputs.forEach((input, index) => {
                docChildren.push(new Paragraph({
                    text: `RAP ${index + 1}: ${input.value}`,
                    bullet: { level: 0 }
                }));
            });

            docChildren.push(new Paragraph({ text: "", spacing: { before: 200, after: 200 } }));
            docChildren.push(new Paragraph({ text: "2. ESTRUCTURA DE ALINEACIÓN CONSTRUCTIVA (BIGGS)", heading: HeadingLevel.HEADING_2 }));

            unitItems.forEach((item, index) => {
                const title = item.querySelector('.unit-title-input').value;
                const sinc = item.querySelector('.ai-sinc').value;
                const asinc = item.querySelector('.ai-asinc').value;
                const evalStr = item.querySelector('.ai-eval').value;
                const instStr = item.querySelector('.ai-inst').value;
                const recStr = item.querySelector('.ai-rec').value;

                docChildren.push(new Paragraph({ text: `${title}`, heading: HeadingLevel.HEADING_3, spacing: { before: 200 } }));
                docChildren.push(new Paragraph({ children: [new TextRun({ text: "Enseñanza Sincrónica: ", bold: true }), new TextRun(sinc)] }));
                docChildren.push(new Paragraph({ children: [new TextRun({ text: "Aprendizaje Asincrónico: ", bold: true }), new TextRun(asinc)] }));
                docChildren.push(new Paragraph({ children: [new TextRun({ text: "Evidencias: ", bold: true }), new TextRun(evalStr)] }));
                docChildren.push(new Paragraph({ children: [new TextRun({ text: "Instrumento de Evaluación: ", bold: true }), new TextRun(instStr)] }));
                docChildren.push(new Paragraph({ children: [new TextRun({ text: "Recursos: ", bold: true }), new TextRun(recStr)] }));
            });

            // Ensamblar y Descargar Documento
            const doc = new Document({ sections: [{ properties: {}, children: docChildren }] });
            const blob = await Packer.toBlob(doc);
            saver(blob, `Pedagogia_${courseName.substring(0, 15).replace(/\s/g, '_')}.docx`);

        } catch (error) {
            console.error("Error al exportar:", error);
            alert("Fallo en la exportación: " + error.message);
        }
    });

    // Botón 2: Formato Institucional ESUFA (Matriz de Saberes)
    exportEsufaBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        
        try {
            const courseValue = courseSelector.value;
            let courseName = courseSelector.options[courseSelector.selectedIndex].text;
            if(courseValue === 'NUEVA') courseName = document.getElementById('customCourseName').value || 'Nueva Asignatura';

            const credits = creditsInput.value;
            const hTot = valTotal.textContent;
            const hSinc = valSinc.textContent;
            const hAsinc = valAsinc.textContent;
            
            const raInputs = document.querySelectorAll('.ra-item input[type="text"]');
            const unitItems = document.querySelectorAll('.unit-item');

            const docxLib = window.docx;
            const saver = window.saveAs;

            if (!docxLib || !saver) {
                alert("🔴 ERROR: Las librerías de Word (docx/FileSaver) no se cargaron.\n\n" +
                      "Motivos comunes:\n" +
                      "1. Su navegador bloqueó los archivos externos por seguridad (CORS).\n" +
                      "2. No tiene conexión a internet activa.\n" +
                      "3. Está abriendo el archivo localmente y el navegador restringe scripts remotos.\n\n" +
                      "Solución Sugerida: Intente abrir el archivo con Microsoft Edge o use una conexión a internet estable.");
                return;
            }

            const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, AlignmentType, HeadingLevel, PageOrientation } = docxLib;

            // Información de Cabecera ESUFA
            const headerChildren = [
                new Paragraph({ 
                    text: `SÍLABO DE ASIGNATURA - FORMATO INSTITUCIONAL`, 
                    heading: HeadingLevel.HEADING_2, 
                    alignment: AlignmentType.CENTER 
                }),
                new Paragraph({ text: "", spacing: { after: 100 } }),
                new Paragraph({ text: `PROGRAMA: Tecnología en Gestión de Recursos Aéreos (Virtual)`, bold: true }),
                new Paragraph({ 
                    children: [
                        new TextRun({ text: "ASIGNATURA/MÓDULO: ", bold: true }), 
                        new TextRun(courseName)
                    ] 
                }),
                new Paragraph({ 
                    text: `CRÉDITOS: ${credits} | HORAS TOTALES: ${hTot} | AD Sincrónicas: ${hSinc} | TI Asincrónicas: ${hAsinc}`,
                    spacing: { after: 200 }
                }),
                new Paragraph({ 
                    text: "MATRIZ DE ALINEACIÓN PEDAGÓGICA Y SABERES", 
                    heading: HeadingLevel.HEADING_3, 
                    alignment: AlignmentType.CENTER, 
                    spacing: { after: 200 } 
                })
            ];

            const tableRows = [];

            // 1. Cabeceras de la Matriz (Adaptadas a modelo virtual)
            tableRows.push(new TableRow({
                children: [
                    new TableCell({ children: [new Paragraph({text: "Resultado de Aprendizaje (RAP)", bold:true})], width: {size: 18, type: WidthType.PERCENTAGE} }),
                    new TableCell({ children: [new Paragraph({text: "Unidad / Eje Temático", bold:true})], width: {size: 18, type: WidthType.PERCENTAGE} }),
                    new TableCell({ children: [new Paragraph({text: "Mediación Sincrónica", bold:true})], width: {size: 18, type: WidthType.PERCENTAGE} }),
                    new TableCell({ children: [new Paragraph({text: "Trabaio Asincrónico", bold:true})], width: {size: 18, type: WidthType.PERCENTAGE} }),
                    new TableCell({ children: [new Paragraph({text: "Evidencia de Logro", bold:true})], width: {size: 12, type: WidthType.PERCENTAGE} }),
                    new TableCell({ children: [new Paragraph({text: "Instrumento", bold:true})], width: {size: 8, type: WidthType.PERCENTAGE} }),
                    new TableCell({ children: [new Paragraph({text: "Recursos", bold:true})], width: {size: 8, type: WidthType.PERCENTAGE} })
                ],
            }));

            // 2. Llenado dinámico de la Matriz
            unitItems.forEach((item, idx) => {
                const title = item.querySelector('.unit-title-input').value;
                const sinc = item.querySelector('.ai-sinc').value;
                const asinc = item.querySelector('.ai-asinc').value;
                const evalStr = item.querySelector('.ai-eval').value;
                const instStr = item.querySelector('.ai-inst').value;
                const recStr = item.querySelector('.ai-rec').value;
                
                // Mapeo lógico de RAP a Unidad
                let rapText = "RAP Pendiente de definir";
                if(raInputs[idx]) rapText = raInputs[idx].value;
                else if(raInputs.length > 0) rapText = raInputs[0].value;

                tableRows.push(new TableRow({
                    children: [
                        new TableCell({ children: [new Paragraph(rapText)] }),
                        new TableCell({ children: [new Paragraph(title)] }),
                        new TableCell({ children: [new Paragraph(sinc)] }),
                        new TableCell({ children: [new Paragraph(asinc)] }),
                        new TableCell({ children: [new Paragraph(evalStr)] }),
                        new TableCell({ children: [new Paragraph(instStr)] }),
                        new TableCell({ children: [new Paragraph(recStr)] })
                    ]
                }));
            });

            const docTable = new Table({
                rows: tableRows,
                width: { size: 100, type: WidthType.PERCENTAGE }
            });

            const doc = new Document({
                sections: [{
                    properties: { orientation: PageOrientation ? PageOrientation.LANDSCAPE : 'landscape' },
                    children: [...headerChildren, docTable]
                }]
            });

            const blob = await Packer.toBlob(doc);
            saver(blob, `FORMATO_ESUFA_${courseValue || 'Matriz'}.docx`);

        } catch (error) {
            console.error("Error al exportar ESUFA:", error);
            alert("Error crítico al generar la Matriz ESUFA: " + error.message);
        }
    });

});
