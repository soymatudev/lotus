<?php

namespace Admi;

/**
 * MaBanco
 *
 * @Table(name="ma_banco")
 * @Entity
 */
class MaBanco
{
    public function getASClassName()
    {
        return 'Admi.MaBanco';
    }

    /**
     * @var string $clave
     *
     * @Column(name="clave", type="string", length=4, nullable=false)
     * @Id
     */
    public $clave;

    /**
     * @var string $descri
     *
     * @Column(name="descri", type="string", length=40, nullable=true)
     */
    public $descri;

    /**
     * @var string $domici
     *
     * @Column(name="domici", type="string", length=40, nullable=true)
     */
    public $domici;

    /**
     * @var string $coloni
     *
     * @Column(name="coloni", type="string", length=20, nullable=true)
     */
    public $coloni;

    /**
     * @var string $munici
     *
     * @Column(name="munici", type="string", length=3, nullable=true)
     */
    public $munici;

    /**
     * @var string $estado
     *
     * @Column(name="estado", type="string", length=3, nullable=true)
     */
    public $estado;

    /**
     * @var string $pais
     *
     * @Column(name="pais", type="string", length=3, nullable=true)
     */
    public $pais;

    /**
     * @var string $telef1
     *
     * @Column(name="telef1", type="string", length=15, nullable=true)
     */
    public $telef1;

    /**
     * @var string $telef2
     *
     * @Column(name="telef2", type="string", length=15, nullable=true)
     */
    public $telef2;

    /**
     * @var string $numfax
     *
     * @Column(name="numfax", type="string", length=15, nullable=true)
     */
    public $numfax;

    /**
     * @var string $contac
     *
     * @Column(name="contac", type="string", length=40, nullable=true)
     */
    public $contac;


    /**
     * Set clave
     *
     * @param string $clave
     */
    public function setClave($clave)
    {
        $this->clave = $clave;
    }

    /**
     * Get clave
     *
     * @return string $clave
     */
    public function getClave()
    {
        return $this->clave;
    }

    /**
     * Set descri
     *
     * @param string $descri
     */
    public function setDescri($descri)
    {
        $this->descri = $descri;
    }

    /**
     * Get descri
     *
     * @return string $descri
     */
    public function getDescri()
    {
        return $this->descri;
    }

    /**
     * Set domici
     *
     * @param string $domici
     */
    public function setDomici($domici)
    {
        $this->domici = $domici;
    }

    /**
     * Get domici
     *
     * @return string $domici
     */
    public function getDomici()
    {
        return $this->domici;
    }

    /**
     * Set coloni
     *
     * @param string $coloni
     */
    public function setColoni($coloni)
    {
        $this->coloni = $coloni;
    }

    /**
     * Get coloni
     *
     * @return string $coloni
     */
    public function getColoni()
    {
        return $this->coloni;
    }

    /**
     * Set munici
     *
     * @param string $munici
     */
    public function setMunici($munici)
    {
        $this->munici = $munici;
    }

    /**
     * Get munici
     *
     * @return string $munici
     */
    public function getMunici()
    {
        return $this->munici;
    }

    /**
     * Set estado
     *
     * @param string $estado
     */
    public function setEstado($estado)
    {
        $this->estado = $estado;
    }

    /**
     * Get estado
     *
     * @return string $estado
     */
    public function getEstado()
    {
        return $this->estado;
    }

    /**
     * Set pais
     *
     * @param string $pais
     */
    public function setPais($pais)
    {
        $this->pais = $pais;
    }

    /**
     * Get pais
     *
     * @return string $pais
     */
    public function getPais()
    {
        return $this->pais;
    }

    /**
     * Set telef1
     *
     * @param string $telef1
     */
    public function setTelef1($telef1)
    {
        $this->telef1 = $telef1;
    }

    /**
     * Get telef1
     *
     * @return string $telef1
     */
    public function getTelef1()
    {
        return $this->telef1;
    }

    /**
     * Set telef2
     *
     * @param string $telef2
     */
    public function setTelef2($telef2)
    {
        $this->telef2 = $telef2;
    }

    /**
     * Get telef2
     *
     * @return string $telef2
     */
    public function getTelef2()
    {
        return $this->telef2;
    }

    /**
     * Set numfax
     *
     * @param string $numfax
     */
    public function setNumfax($numfax)
    {
        $this->numfax = $numfax;
    }

    /**
     * Get numfax
     *
     * @return string $numfax
     */
    public function getNumfax()
    {
        return $this->numfax;
    }

    /**
     * Set contac
     *
     * @param string $contac
     */
    public function setContac($contac)
    {
        $this->contac = $contac;
    }

    /**
     * Get contac
     *
     * @return string $contac
     */
    public function getContac()
    {
        return $this->contac;
    }
}