<?php

namespace Admi;

/**
 * MaCaja
 *
 * @Table(name="ma_caja")
 * @Entity
 */
class MaCaja
{
    public function getASClassName()
    {
        return 'db.iceBoss.MaCaja';
    }
 
	/**
     * @var string $clave
     *
     * @Column(name="clave", type="string", length=3, nullable=false)
     * 
     */
    public $clave;
    
    /**
     * @var string $macAddrs
     *
     * @Column(name="mac_addrs", type="string", length=20, nullable=false)
     * @Id
     */
    public $macAddrs;

    /**
     * @var Zend_Date $fLogin
     *
     * @Column(name="f_login", type="datetime", length=25, nullable=true)
     */
    public $fLogin;

    /**
     * @var decimal $limite
     *
     * @Column(name="limite", type="decimal", nullable=true)
     */
    public $limite;
    
	/**
     * @var string $usuario
     *
     * @Column(name="usuario", type="string",  length=25,nullable=true)
     */
    public $usuario;
    
    /**
     * @var string $aviso
     *
     * @Column(name="aviso", type="string",  length=6,nullable=true)
     */
    public $aviso;
    
    /**
     * @var decimal $total
     *
     * @Column(name="total", type="decimal", nullable=true)
     */
    public $total;   
    
    /**
     * @var decimal $subtotal
     *
     * @Column(name="subtotal", type="decimal", nullable=true)
     */
    public $subtotal;

    /**
     * @var decimal $impuestos
     *
     * @Column(name="impuestos", type="decimal", nullable=true)
     */
    public $impuestos;

    /**
     * @var Zend_Date $bloquea
     *
     * @Column(name="bloquea", type="datetime", nullable=true)
     */
    public $bloquea;
    
    /**
     * @var decimal $dotacion
     *
     * @Column(name="dotacion", type="decimal", nullable=true)
     */
    public $dotacion;
    
    /**
     * @var string $vtaCre
     *
     * @Column(name="vta_cre", type="string", length=1, nullable=true)
     */
    public $vtaCre;
    
    /**
     * @var string $javaPath
     *
     * @Column(name="java_path", type="string", length=50, nullable=true)
     */
    public $javaPath;
    
    /**
     * @var string $impDos
     *
     * @Column(name="imp_dos", type="string", length=1, nullable=true)
     */
    public $impDos;
    
	/**
	 * @return the $impDos
	 */
	public function getImpDos() {
		return $this->impDos;
	}

	/**
	 * @param string $impDos
	 */
	public function setImpDos($impDos) {
		$this->impDos = $impDos;
	}

	/**
	 * @return the $javaPath
	 */
	public function getJavaPath() {
		return $this->javaPath;
	}

	/**
	 * @param string $javaPath
	 */
	public function setJavaPath($javaPath) {
		$this->javaPath = $javaPath;
	}

	/**
	 * @return the $vtaCre
	 */
	public function getVtaCre() {
		return $this->vtaCre;
	}

	/**
	 * @param \Admi\decimal $vtaCre
	 */
	public function setVtaCre($vtaCre) {
		$this->vtaCre = $vtaCre;
	}

	/**
	 * @return the $total
	 */
	public function getTotal() {
		return $this->total;
	}

	/**
	 * @return the $subtotal
	 */
	public function getSubtotal() {
		return $this->subtotal;
	}

	/**
	 * @return the $impuestos
	 */
	public function getImpuestos() {
		return $this->impuestos;
	}

	/**
	 * @param \Admi\decimal $total
	 */
	public function setTotal($total) {
		$this->total = $total;
	}

	/**
	 * @param \Admi\decimal $subtotal
	 */
	public function setSubtotal($subtotal) {
		$this->subtotal = $subtotal;
	}

	/**
	 * @param \Admi\decimal $impuestos
	 */
	public function setImpuestos($impuestos) {
		$this->impuestos = $impuestos;
	}

	/**
	 * @return the $clave
	 */
	public function getClave() {
		return $this->clave;
	}

	/**
	 * @return the $macAddrs
	 */
	public function getMacAddrs() {
		return $this->macAddrs;
	}

	/**
	 * @return the $fLogin
	 */
	public function getFLogin() {
		return $this->fLogin;
	}

	/**
	 * @return the $limite
	 */
	public function getLimite() {
		return $this->limite;
	}

	/**
	 * @return the $usuario
	 */
	public function getUsuario() {
		return $this->usuario;
	}

	/**
	 * @return the $aviso
	 */
	public function getAviso() {
		return $this->aviso;
	}

	/**
	 * @return the $bloquea
	 */
	public function getBloquea() {
		return $this->bloquea;
	}

	
	/**
	 * @return the $dotacion
	 */
	public function getDotacion() {
		return $this->dotacion;
	}
	
	
	
	/**
	 * @param string $clave
	 */
	public function setClave($clave) {
		$this->clave = $clave;
	}

	/**
	 * @param string $macAddrs
	 */
	public function setMacAddrs($macAddrs) {
		$this->macAddrs = $macAddrs;
	}

	/**
	 * @param \Admi\datetime $fLogin
	 */
	public function setFLogin($fLogin) {
		$this->fLogin = $fLogin;
	}

	/**
	 * @param number $limite
	 */
	public function setLimite($limite) {
		$this->limite = $limite;
	}

	/**
	 * @param string $usuario
	 */
	public function setUsuario($usuario) {
		$this->usuario = $usuario;
	}

	/**
	 * @param string $aviso
	 */
	public function setAviso($aviso) {
		$this->aviso = $aviso;
	}

	/**
	 * @param \Admi\datetime $bloquea
	 */
	public function setBloquea($bloquea) {
		$this->bloquea = $bloquea;
	}

	/**
	 * @param number $dotacion
	 */
	public function setDotacion($dotacion) {
		$this->dotacion = $dotacion;
	}
    
}