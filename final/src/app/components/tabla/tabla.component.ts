import { Component, OnInit } from '@angular/core';
import { AutosService } from '../../services/autos.service';

@Component({
  selector: 'app-tabla',
  standalone: false,
  templateUrl: './tabla.component.html',
  styleUrl: './tabla.component.css'
})
export class TablaComponent implements OnInit{
  autos: any[] = [];

  constructor(private autosService: AutosService) {}

  ngOnInit(): void {
  this.autosService.getAutos().subscribe({
    next: (data) => {
      const autosArray: any[] = [];

      // Recorrer cada marca
      Object.keys(data).forEach(marca => {
        const autosPorMarca = data[marca];
        Object.keys(autosPorMarca).forEach(key => {
          autosArray.push({
            marca: marca,                     
            modelo: autosPorMarca[key].Modelo,
            color: autosPorMarca[key].Color,
            tipo: autosPorMarca[key].Tipo,
            uso: autosPorMarca[key].Uso
          });
        });
      });

      this.autos = autosArray;
      console.log('Autos listos para la tabla:', this.autos);
    },
    error: (err) => {
      console.error('Error al obtener autos de Firebase:', err);
    }
  });
  }

}
