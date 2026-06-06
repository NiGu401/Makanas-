import React from 'react'
import Button from 'react-bootstrap/Button';

function Home() {
  return (
    <div>
        <nav class="navbar navbar-expand-sm navbar-dark" id="navbar">
        <div class="container-fluid">
            <a class="navbar-brand" href="index.html">
            </a>
            <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarSupportedContent">
                <ul class="navbar-nav ms-auto">
                    <li class="nav-item"><a class="nav-link active" href="index.html">Inicio</a></li>
                    <li class="nav-item"><a class="nav-link" href="Verduras.html">Verduras y Fruta</a></li>
                    <li class="nav-item"><a class="nav-link" href="#">Bebidas y Lacteos</a></li>
                    <li class="nav-item"><a class="nav-link" href="#">Comida Rapida Y Masitas</a></li>
                    <li class="nav-item"><a class="nav-link" href="#">Otros Productos</a></li>
                </ul>
            </div>
        </div>
    </nav>
    </div>
  )
}

export default Home